#!/usr/bin/env node
// 试作一个 archetype：node broll/scripts/try.mjs <arch> '<options json>' '<data json>' [--aspect 16:9|9:16] [--poster a.jpg] [--out dir] [--t 6.2]
// 生成一个临时 preset，出一张结束帧静帧（jpg），路径打印在最后一行。给写 archetype 的人快速看版式用。
import fss from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { HERE, ROOT } from './catalog.mjs';

const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const positional = argv.filter((a, i) => !a.startsWith('--') && !(i > 0 && argv[i - 1].startsWith('--')));
const [arch, optsJson, dataJson] = positional;
if (!arch || !optsJson || !dataJson) { console.error('用法: try.mjs <arch> <options-json> <data-json> [--aspect 16:9] [--poster a.jpg] [--out dir] [--t 6.2]'); process.exit(2); }
const name = 'zz-try-' + arch.replace(/[^a-z0-9]/gi, '');
const file = path.join(ROOT, 'shots', name + '.mjs');
fss.writeFileSync(file, `import { build as arch } from './arch/${arch}.mjs';
export const meta = { zh: '试作', category: '图表数据', beats: ['number'], description: '试作', id: '${name}', group: 'try', duration: 6.6 };
export const defaults = ${dataJson};
export const OPTIONS = ${optsJson};
export default function build(ctx) { return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait }); }
`);
const out = path.resolve(opt('out', `/tmp/broll-try/${name}-${opt('aspect', '16x9').replace(':', 'x')}`));
fss.rmSync(out, { recursive: true, force: true });
const args = [path.join(HERE, 'create.mjs'), '--shot', name, '--out', out, '--aspect', opt('aspect', '16:9'), '--stills', opt('t', '6.2'), '--dir', path.join(out, 'stills')];
if (opt('poster')) args.push('--poster', path.resolve(opt('poster')));
const r = spawnSync('node', args, { encoding: 'utf8' });
try { fss.unlinkSync(file); } catch {}
if (r.status !== 0 || !fss.existsSync(path.join(out, 'stills', '000.png'))) { console.error((r.stderr || r.stdout).split('\n').filter(l => !/UNDICI|trace-warnings/.test(l)).join('\n')); process.exit(1); }
const jpg = out + '.jpg';
spawnSync('magick', [path.join(out, 'stills', '000.png'), '-resize', opt('aspect', '16:9') === '9:16' ? '405x720' : '960x540', '-quality', '86', jpg]);
console.log(jpg);
