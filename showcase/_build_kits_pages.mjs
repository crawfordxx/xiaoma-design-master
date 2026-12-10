#!/usr/bin/env node
// 生成 sitekit / deckkit 的展示页：node showcase/_build_kits_pages.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CSS = `:root{--bg:#08090c;--panel:#12161c;--line:rgba(255,255,255,.12);--ink:#f5f7fa;--muted:#9ca3af;--acc:#38bdf8}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.6 -apple-system,"PingFang SC","Noto Sans SC",sans-serif}a{color:var(--acc);text-decoration:none}
.wrap{max-width:1240px;margin:0 auto;padding:0 24px}header{padding:64px 0 24px;border-bottom:1px solid var(--line)}.eyebrow{font:700 12px/1 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
h1{font-size:40px;line-height:1.15;margin:16px 0 12px;letter-spacing:-.02em}.lead{font-size:17px;color:var(--muted);max-width:820px}h2{font-size:24px;margin:56px 0 14px}
pre{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px 18px;overflow:auto;font:13px/1.6 ui-monospace,monospace;color:#dbeafe}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.card img{display:block;width:100%;background:#000;object-fit:cover;object-position:top}.card .b{padding:12px 14px}.card .t{font-weight:700;font-size:15px}.card .t span{font:500 11px ui-monospace,monospace;color:var(--muted);margin-left:8px}
.card .d{color:var(--muted);font-size:13px;margin-top:4px;height:40px;overflow:hidden}.card .k{margin-top:8px;display:flex;gap:6px;flex-wrap:wrap}.k i{font:500 11px/1 ui-monospace,monospace;font-style:normal;padding:5px 8px;border-radius:999px;border:1px solid var(--line);color:#cbd5e1}
.sites .card img{aspect-ratio:480/1400}.decks .card img{aspect-ratio:16/9}footer{margin:72px 0 40px;padding-top:20px;border-top:1px solid var(--line);color:var(--muted);font-size:13px}`;
function page({ eyebrow, title, lead, pre, cls, cards, footer }) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${CSS}</style></head><body><div class="wrap">
<header><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p class="lead">${lead}</p><pre>${esc(pre)}</pre></header>
<h2>${cards.length} 套示例</h2><div class="grid ${cls}">${cards.map(c => `<article class="card"><img src="${c.img}" alt="${esc(c.t)}" loading="lazy"><div class="b"><div class="t">${esc(c.t)}<span>${esc(c.id)}</span></div><div class="d">${esc(c.d)}</div><div class="k">${c.k.map(x => `<i>${esc(x)}</i>`).join('')}</div></div></article>`).join('')}</div>
<footer>${footer}</footer></div></body></html>`;
}
// sites
const siteDir = path.join(ROOT, 'showcase/xiaoma-gen-ui/sitekit');
const siteCards = [];
for (const f of fs.readdirSync(path.join(siteDir, 'shots')).filter(f => f.endsWith('.jpg') && !f.includes('-full'))) {
  const id = f.replace('.jpg', ''); const p = path.join(ROOT, 'skills/xiaoma-gen-ui/sitekit/presets', id + '.json'); if (!fs.existsSync(p)) continue;
  const j = JSON.parse(fs.readFileSync(p, 'utf8')); const t = j.tokens || {};
  siteCards.push({ id, img: `shots/${f}`, t: j.zh, d: j.note, k: [j.type, t.dark ? '深色' : '浅色', t.font === 'serif' ? '衬线' : t.font === 'mono' ? '等宽' : '无衬线', t.radius, (j.sections || []).length + ' 区块'] });
}
fs.writeFileSync(path.join(siteDir, 'index.html'), page({ eyebrow: 'xiaoma-gen-ui · sitekit', title: '单文件落地页套件 · 116 套预设', lead: '每套预设 = 设计令牌 + 品牌 + 区块顺序 → 一个自包含的 index.html（零外部请求、响应式、滚动 reveal、减少动效）。下面是按类型抽样的全页截图；文案与图位都是占位，换成自己的即可。', pre: 'node skills/xiaoma-gen-ui/sitekit/build.mjs --list\nnode skills/xiaoma-gen-ui/sitekit/build.mjs sitekit/presets/<id>.json --out site/ --shot site/full.jpg', cls: 'sites', cards: siteCards, footer: '由 sitekit/build.mjs 生成（预设在 skills/xiaoma-gen-ui/sitekit/presets/）。' }));
// decks
const deckDir = path.join(ROOT, 'showcase/xiaoma-ppt/deckkit');
const deckCards = [];
for (const f of fs.readdirSync(path.join(deckDir, 'sheets')).filter(f => f.endsWith('.jpg'))) {
  const id = f.replace('.jpg', ''); const p = path.join(ROOT, 'skills/xiaoma-ppt/deckkit/decks', id + '.json'); if (!fs.existsSync(p)) continue;
  const j = JSON.parse(fs.readFileSync(p, 'utf8')); const t = j.theme || {};
  deckCards.push({ id, img: `sheets/${f}`, t: j.zh, d: j.note, k: [j.kind, t.band ? '斜切标题带' : '面板', t.font === 'serif' ? '衬线' : t.font === 'mono' ? '等宽' : '无衬线', (j.slides || []).length + ' 页'] });
}
fs.writeFileSync(path.join(deckDir, 'index.html'), page({ eyebrow: 'xiaoma-ppt · deckkit', title: '内置 HTML 演示套件 · 51 套风格', lead: '每套 = 主题令牌 + 12 种版式 → 一个自包含的 deck.html（1280×720，键盘翻页），遵守 xiaoma-studio 渲染合约，可直接导出每页 PNG / PDF。下面是每套前 6 页的拼图。', pre: 'node skills/xiaoma-ppt/deckkit/build.mjs --list\nnode skills/xiaoma-ppt/deckkit/build.mjs deckkit/decks/<id>.json --out deck/\nnode skills/xiaoma-studio/engine/render.mjs deck/deck.html --slides deck/png --pdf deck/deck.pdf', cls: 'decks', cards: deckCards, footer: '由 deckkit/build.mjs 生成（预设在 skills/xiaoma-ppt/deckkit/decks/）。' }));
console.log('sites', siteCards.length, 'decks', deckCards.length);
