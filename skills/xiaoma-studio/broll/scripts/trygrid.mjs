#!/usr/bin/env node
// 一次试作多个组合并拼成一张图：node broll/scripts/trygrid.mjs <arch> <specs.json> [--cols 2] [--poster a.jpg]
// specs.json: [{"o": {options}, "d": {data}, "aspect": "16:9", "style": "black-grid-white", "t": 6.2}, ...] 最多 8 个
// 输出一张拼图 jpg（每个 480×270 或竖屏 202×360），路径打印在最后一行。给写 archetype 的人省上下文用。
import fss from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { HERE, ROOT } from './catalog.mjs';

const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const positional = argv.filter((a, i) => !a.startsWith('--') && !(i > 0 && argv[i - 1].startsWith('--')));
const [arch, specFile] = positional;
if (!arch || !specFile) { console.error('用法: trygrid.mjs <arch> <specs.json> [--cols 2] [--poster a.jpg]'); process.exit(2); }
const specs = JSON.parse(fss.readFileSync(specFile, 'utf8')).slice(0, 8);
const cols = +opt('cols', 2);
const outDir = `/tmp/broll-try/${arch}-${Date.now()}`;
fss.mkdirSync(outDir, { recursive: true });
const thumbs = [];
const name = 'zz-try-' + arch.replace(/[^a-z0-9]/gi, '');
const file = path.join(ROOT, 'shots', name + '.mjs');
fss.writeFileSync(file, `import { build as arch } from './arch/${arch}.mjs';
export const meta = { zh: '试作', category: '图表数据', beats: ['number'], description: '试作', id: '${name}', group: 'try', duration: 6.6 };
export const defaults = {};
export default function build(ctx) { return arch(ctx, { ...(ctx.data.__o || {}), data: { ...(ctx.data.__d || {}) }, P: ctx.portrait }); }
`);
let errors = [];
specs.forEach((s, i) => {
  const out = path.join(outDir, String(i));
  const args = [path.join(HERE, 'create.mjs'), '--shot', name, '--out', out, '--aspect', s.aspect || '16:9', '--stills', String(s.t ?? 6.2), '--dir', path.join(out, 'stills'), '--data', path.join(outDir, `d${i}.json`), '--style', s.style || 'black-grid-white'];
  fss.writeFileSync(path.join(outDir, `d${i}.json`), JSON.stringify({ __o: s.o || {}, __d: s.d || {} }));
  if (opt('poster')) args.push('--poster', path.resolve(opt('poster')));
  const r = spawnSync('node', args, { encoding: 'utf8' });
  const png = path.join(out, 'stills', '000.png');
  if (r.status !== 0 || !fss.existsSync(png)) { errors.push(`#${i} ${JSON.stringify(s.o)}: ` + (r.stderr || r.stdout).split('\n').filter(l => l && !/UNDICI|trace-warnings/.test(l)).slice(-2).join(' | ')); return; }
  const thumb = path.join(outDir, `t${i}.jpg`);
  spawnSync('magick', [png, '-resize', (s.aspect || '16:9') === '9:16' ? '270x480' : '480x270', '-background', '#222', '-gravity', 'center', '-extent', (s.aspect === '9:16' ? '270x480' : '480x270'), '-quality', '84', thumb]);
  thumbs.push(thumb);
});
try { fss.unlinkSync(file); } catch {}
if (errors.length) console.error('FAILED:\n' + errors.join('\n'));
if (!thumbs.length) process.exit(1);
const grid = `${outDir}-grid.jpg`;
// 按每行 / 每列的最大尺寸排网格（横屏 480×270，竖屏 270×480），再 xstack
const dims = specs.slice(0, thumbs.length).map(s => (s.aspect === '9:16') ? [270, 480] : [480, 270]);
const rows = Math.ceil(thumbs.length / cols);
const colW = Array.from({ length: cols }, (_, c) => Math.max(0, ...dims.filter((_, i) => i % cols === c).map(d => d[0])) + 6);
const rowH = Array.from({ length: rows }, (_, r) => Math.max(0, ...dims.filter((_, i) => Math.floor(i / cols) === r).map(d => d[1])) + 6);
const x0 = colW.map((_, c) => colW.slice(0, c).reduce((a, b) => a + b, 0)), y0 = rowH.map((_, r) => rowH.slice(0, r).reduce((a, b) => a + b, 0));
const layout = dims.map((d, i) => `${x0[i % cols]}_${y0[Math.floor(i / cols)]}`).join('|');
const inputs = thumbs.flatMap(t => ['-i', t]);
const n = thumbs.length;
let r2;
if (n === 1) { r2 = spawnSync('magick', [thumbs[0], '-bordercolor', '0x2a2a2a', '-border', '6', grid]); }
else r2 = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...inputs, '-filter_complex', `${thumbs.map((_, i) => `[${i}]`).join('')}xstack=inputs=${n}:layout=${layout}:fill=0x2a2a2a`, '-frames:v', '1', '-q:v', '3', grid], { encoding: 'utf8' });
if (r2.status !== 0) { console.error(r2.stderr || r2.stdout); process.exit(1); }
console.log(grid);
