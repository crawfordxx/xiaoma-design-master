#!/usr/bin/env node
// B-roll 镜头库 CLI：用一个镜头模板 + 你的内容 JSON，生成可独立打开的合成页，并可选拼图 / 出片 / 自检。
//
//   node broll/scripts/create.mjs --list [--cat 口播叠加] [--beat number] [--presenter]
//   node broll/scripts/create.mjs --schema <镜头id>              打印数据字段（含占位默认值）
//   node broll/scripts/create.mjs --shot <镜头id> --out <目录> [--data content.json] [--images images.json]
//        [--media presenter.mp4] [--poster a.jpg] [--style black-grid-white] [--aspect 16:9|9:16|4:3|3:4]
//        [--resolution 1080p|720p|2k|4k] [--duration 6.4] [--no-finish] [--focus 0.5,0.32]
//        [--sheet out/sheet.jpg] [--stills 1,3,5 --dir out/stills] [--render] [--lint]
//   node broll/scripts/create.mjs --plan script.txt|script.srt --out plan.json   逐句配镜头
import fss from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { STYLES_16, aspects, resolutions, resolveStyleId } from './themes.mjs';
import { createComposition } from './builder.mjs';
import { loadShot, loadAllShots, shotIds, ASSETS, ENGINE } from './catalog.mjs';

const USAGE = `用法：
  node broll/scripts/create.mjs --list [--cat 类别] [--beat 句型] [--presenter]      列出镜头库
  node broll/scripts/create.mjs --schema <镜头id>                                   看数据字段
  node broll/scripts/create.mjs --shot <镜头id> --out <目录> [选项]                   生成合成页
  node broll/scripts/create.mjs --plan <脚本.txt|字幕.srt> --out plan.json            逐句配镜头
选项：
  --data <file.json>      你的文字和数字（字段见 --schema；没给的字段保留占位默认值）
  --images <file.json>    {"槽位": "图片或视频路径"}（mp4/webm 会当素材片播放）
  --media <file.mp4>      口播素材（镜头有口播窗时用）
  --poster <file.jpg>     口播素材的封面帧（可选）
  --focus <x,y>           脸部焦点 0–1（默认 0.5,0.32）
  --style <id>            16 套风格之一，默认 black-grid-white
  --aspect <比例>         16:9 / 9:16 / 4:3 / 3:4，默认 16:9
  --resolution <档>       720p / 1080p / 2k / 4k，默认 1080p
  --duration <秒>         对齐口播句子时长：最多加速 1.6×，否则停在结束帧
  --no-finish             关掉成片层（慢推镜 / 颗粒 / 暗角）
  --sheet <jpg>           生成后用引擎出一张拼图（每 0.5 秒一帧）
  --stills <t1,t2> [--dir <目录>]   出指定时刻的静帧
  --render                出 out/output.mp4（按 --resolution 缩放）
  --lint                  跑引擎自检（确定性 / 对比度 / 重叠）`;

export function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) continue;
    const k = argv[i].slice(2), v = argv[i + 1];
    if (v === undefined || v.startsWith('--')) out[k] = true;
    else { out[k] = v; i++; }
  }
  return out;
}

const CATS = ['口播叠加', '图表数据', '动态文字', '转场章节', '产品UI', '发布片场景', '图解步骤证据'];

export async function listShots(filter = {}) {
  const all = await loadAllShots();
  return all.filter(({ meta }) =>
    (!filter.cat || meta.category === filter.cat) &&
    (!filter.beat || (meta.beats || []).includes(filter.beat)) &&
    (!filter.presenter || meta.needsPresenter));
}

export function printList(filter = {}) {
  const rows = listShotsSync(filter);
  const byCat = new Map();
  for (const r of rows) { if (!byCat.has(r.meta.category)) byCat.set(r.meta.category, []); byCat.get(r.meta.category).push(r); }
  for (const cat of CATS) {
    const items = byCat.get(cat);
    if (!items) continue;
    console.log(`\n## ${cat}`);
    for (const { id, meta } of items) {
      const flags = [meta.needsPresenter ? '口播窗' : '', meta.needsMatte ? '抠像' : ''].filter(Boolean).join(' ');
      console.log(`  ${id.padEnd(26)} ${meta.zh || meta.nameEn || ''}  [${(meta.beats || []).join(',')}] ${meta.duration}s ${flags}`);
      if (meta.description) console.log(`  ${''.padEnd(26)} ${meta.description}`);
    }
  }
  console.log(`\n共 ${rows.length} 个镜头。16 套风格：${STYLES_16.map(s => `${s.id}(${s.zh || s.name})`).join('、')}`);
}

// 同步版本给 --list 用：直接读源码里的 meta，避免为了列个表把全部模块都执行一遍
function listShotsSync(filter) {
  const rows = [];
  for (const id of shotIds()) {
    const src = fss.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'shots', `${id}.mjs`), 'utf8');
    const m = src.match(/export const meta = \{([\s\S]*?)\n\};/);
    const meta = {};
    if (m) {
      for (const line of m[1].split('\n')) {
        const mm = line.match(/^\s*([a-zA-Z]+): (.*?),?\s*$/);
        if (!mm) continue;
        let v = mm[2].replace(/,$/, '');
        if (/^\[/.test(v)) v = v.replace(/[\[\]'" ]/g, '').split(',').filter(Boolean);
        else if (/^'/.test(v)) v = v.slice(1, -1);
        else if (/^(true|false)$/.test(v)) v = v === 'true';
        else if (!isNaN(+v)) v = +v;
        meta[mm[1]] = v;
      }
    }
    if ((!filter.cat || meta.category === filter.cat) && (!filter.beat || (meta.beats || []).includes(filter.beat)) && (!filter.presenter || meta.needsPresenter)) rows.push({ id, meta });
  }
  return rows;
}

async function readJson(file) {
  const abs = path.resolve(file);
  return { value: JSON.parse(fss.readFileSync(abs, 'utf8')), dir: path.dirname(abs) };
}

export async function build(opts) {
  const id = opts.shot;
  const mod = await loadShot(id);
  if (!mod || !mod.meta || typeof mod.default !== 'function') throw new Error(`没有镜头 ${id}。用 --list 看镜头库。`);
  const effect = { meta: { ...mod.meta }, defaults: mod.defaults || {}, default: mod.default };
  let data = {};
  if (opts.data) data = typeof opts.data === 'object' ? opts.data : (await readJson(opts.data)).value;
  let images = {};
  if (opts.images) {
    const { value, dir } = typeof opts.images === 'object' ? { value: opts.images, dir: process.cwd() } : await readJson(opts.images);
    for (const [k, v] of Object.entries(value)) images[k] = path.resolve(dir, v);
  }
  // 内容检查：哪些字段还是占位默认值、哪些字段名写错了
  const leftover = Object.keys(data).length
    ? Object.entries(effect.defaults).filter(([k, v]) => !(k in data) && v !== '' && v !== null && v !== false && !(Array.isArray(v) && !v.length) && !/color|tone|accent|style|theme|mode|variant|icon|orientation|shift|connector/i.test(k)).map(([k]) => k)
    : [];
  if (leftover.length) process.stderr.write(`提示：${id} 这些字段还是示例文案：${leftover.join(', ')}\n`);
  const unknown = Object.keys(data).filter(k => !(k in effect.defaults));
  if (unknown.length) process.stderr.write(`提示：${id} 不认识这些字段：${unknown.join(', ')}（可用：${Object.keys(effect.defaults).join(', ')}）\n`);

  const built = await createComposition({
    effect, out: opts.out, assets: ASSETS, style: opts.style || mod.meta.defaultStyle || 'black-grid-white',
    aspect: opts.aspect || '16:9', resolution: opts.resolution || '1080p', data, images,
    media: opts.media ? path.resolve(opts.media) : undefined, poster: opts.poster ? path.resolve(opts.poster) : undefined,
    focus: opts.focus, targetDuration: opts.duration ? Number(opts.duration) : null, finish: !(opts.finish === false || opts['no-finish']),
  });
  if (built.duration * built.playbackRate < 0.7 * built.nativeDuration) {
    process.stderr.write(`提示：句子只有 ${built.duration}s，${id} 原长 ${built.nativeDuration}s，即使 1.6× 也放不下，考虑换更短的镜头。\n`);
  }
  return built;
}

function engine(args) {
  const r = spawnSync('node', [path.join(ENGINE, ...args[0]), ...args.slice(1)], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`引擎 ${args[0].join(' ')} 退出码 ${r.status}`);
}

async function main() {
  const a = parseArgs(process.argv.slice(2));
  if (a.list) { printList({ cat: a.cat, beat: a.beat, presenter: !!a.presenter }); return; }
  if (a.plan) { const { planFile } = await import('./planner.mjs'); const r = await planFile(a.plan, a.out, { style: a.style, aspect: a.aspect }); console.log(JSON.stringify(r.summary, null, 2)); return; }
  if (a.schema) {
    const mod = await loadShot(a.schema === true ? undefined : a.schema);
    if (!mod) throw new Error(`--schema 需要镜头 id。用 --list 看镜头库。`);
    console.log(JSON.stringify({
      id: mod.meta.id, 名称: mod.meta.zh, 类别: mod.meta.category, 适用句型: mod.meta.beats,
      原长秒: mod.meta.duration, 口播窗: !!mod.meta.needsPresenter, 需要抠像: !!mod.meta.needsMatte,
      说明: mod.meta.description, 示例数据: mod.defaults,
    }, null, 2));
    return;
  }
  if (!a.shot || !a.out) { console.log(USAGE); return; }
  if (a.aspect && !aspects[a.aspect]) throw new Error(`未知画幅 ${a.aspect}`);
  if (a.style) resolveStyleId(a.style);
  if (a.resolution && !resolutions[a.resolution]) throw new Error(`未知分辩率 ${a.resolution}`);

  const built = await build(a);
  const html = built.html;
  const scale = resolutions[a.resolution || '1080p'];
  const extra = ['--scale', String(+scale.toFixed(4))];
  const outMp4 = path.join(built.out, 'output.mp4');
  console.log(JSON.stringify({ ...built, html, render: `node engine/render.mjs ${html} --out ${outMp4} ${extra.join(' ')}` }, null, 2));
  if (a.sheet) engine([['render.mjs'], html, '--sheet', path.resolve(a.sheet), '--scale', '0.5']);
  if (a.stills) engine([['render.mjs'], html, '--stills', a.stills, '--dir', path.resolve(a.dir || path.join(built.out, 'stills'))]);
  if (a.render) engine([['render.mjs'], html, '--out', outMp4, ...extra]);
  if (a.lint) engine([['lint.mjs'], html]);
}

if (process.argv[1] && fss.realpathSync(process.argv[1]) === fss.realpathSync(new URL(import.meta.url).pathname)) {
  main().catch(e => { console.error(e.message); process.exit(1); });
}
