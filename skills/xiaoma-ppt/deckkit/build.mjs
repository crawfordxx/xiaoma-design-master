#!/usr/bin/env node
// 单文件 HTML 演示文稿生成器：deck JSON（theme + slides）→ deck.html（1280×720，键盘翻页，遵守 xiaoma-studio 渲染合约）。
//   node build.mjs <deck.json> --out <dir> [--pdf <file.pdf>]
//   node build.mjs --list                       列出 decks/*.json
// 导出幻灯片 PNG / PDF 也可直接用：node ../../xiaoma-studio/engine/render.mjs <dir>/deck.html --slides out/slides --pdf out/deck.pdf
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICONS = { zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>', sparkle: '<path d="M12 3l1.9 5.8 5.8 1.9-5.8 1.9L12 18.4l-1.9-5.8L4.3 10.7l5.8-1.9z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/>', shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', chart: '<path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3"/>', layers: '<path d="m12 2 10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>', rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2m5.5-4.5 7-7a12.88 12.88 0 0 0-17 17"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', cross: '<path d="M6 6l12 12M18 6L6 18"/>', photo: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>' };
const icon = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.sparkle}</svg>`;
const FONTS = { sans: '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC","Helvetica Neue",Arial,sans-serif', serif: '"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",Georgia,serif', mono: '"SF Mono",Menlo,Consolas,monospace', system: '-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif' };
const DEF = { bg: '#ffffff', surface: '#f6f6f7', ink: '#111111', muted: '#5b6b7a', accent: '#093e81', accentInk: '#ffffff', accent2: '#2f6b62', radius: '0px', font: 'sans', fontDisplay: 'sans', band: false, size: [1280, 720] };

const MAX = (v, m, f) => Math.max(...v.map(x => +x), +m || 0, 1);
function slideHTML(s, i, n, ctx) {
  const foot = `<div class="foot"><span>${esc(ctx.title)}</span><span>${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span></div>`;
  const head = (title, lead) => `${title ? `<h1>${esc(title)}</h1>` : ''}${lead ? `<p class="lead">${esc(lead)}</p>` : ''}`;
  const photo = (label) => `<div class="ph" role="img" aria-label="${esc(label)}">${icon('photo', 56)}<span>${esc(label)}</span></div>`;
  switch (s.layout) {
    case 'cover': return `<section class="slide cover ${ctx.band ? 'band' : ''}">${s.visual === 'photo' ? `<div class="cover-art">${photo('主视觉')}</div>` : ''}<div class="cover-copy">${s.kicker ? `<div class="kicker">${esc(s.kicker)}</div>` : ''}<h1>${esc(s.title)}</h1>${s.sub ? `<p class="sub">${esc(s.sub)}</p>` : ''}<div class="cover-meta">${esc(ctx.by)} · ${esc(ctx.date)}</div></div></section>${foot}`;
    case 'toc': return `<section class="slide">${head(s.title)}<ol class="toc">${(s.items || []).map((t, k) => `<li><span class="num">${String(k + 1).padStart(2, '0')}</span>${esc(t)}</li>`).join('')}</ol></section>${foot}`;
    case 'section': return `<section class="slide section ${ctx.band ? 'band' : ''}"><div class="big-num">${esc(s.number)}</div><h1>${esc(s.title)}</h1>${s.sub ? `<p class="sub">${esc(s.sub)}</p>` : ''}</section>${foot}`;
    case 'bullets': return `<section class="slide">${head(s.title, s.lead)}<ul class="bullets">${(s.items || []).slice(0, 4).map((it, k) => `<li><span class="num">${String(k + 1).padStart(2, '0')}</span><div><b>${esc(typeof it === 'string' ? it : it.title)}</b>${it.text ? `<p>${esc(it.text)}</p>` : ''}</div></li>`).join('')}</ul></section>${foot}`;
    case 'cards': return `<section class="slide">${head(s.title, s.lead)}<div class="cards c${Math.min(4, (s.items || []).length)}">${(s.items || []).slice(0, 4).map((c, k) => `<article class="card"><span class="ic">${icon(c.icon || 'sparkle', 26)}</span><span class="num">${String(k + 1).padStart(2, '0')}</span><b>${esc(c.title)}</b><p>${esc(c.text)}</p></article>`).join('')}</div></section>${foot}`;
    case 'stats': return `<section class="slide">${head(s.title, s.lead)}<div class="stats c${Math.min(4, (s.items || []).length)}">${(s.items || []).slice(0, 4).map((it, k) => `<div class="stat ${k === 0 ? 'hi' : ''}"><div class="v"><span>${esc(it.value)}</span><small>${esc(it.unit || '')}</small></div><div class="l">${esc(it.label)}</div>${it.note ? `<div class="n">${esc(it.note)}</div>` : ''}</div>`).join('')}</div>${s.note ? `<p class="conclusion">${esc(s.note)}</p>` : ''}</section>${foot}`;
    case 'compare': return `<section class="slide">${head(s.title)}<div class="compare"><div class="side"><h2>${esc(s.left?.title)}</h2><ul>${(s.left?.items || []).map(t => `<li><span class="mk bad">×</span>${esc(t)}</li>`).join('')}</ul></div><div class="vs">VS</div><div class="side hi"><h2>${esc(s.right?.title)}</h2><ul>${(s.right?.items || []).map(t => `<li><span class="mk ok">✓</span>${esc(t)}</li>`).join('')}</ul></div></div>${s.verdict ? `<p class="conclusion">${esc(s.verdict)}</p>` : ''}</section>${foot}`;
    case 'chart': return `<section class="slide">${head(s.title)}<div class="chart-wrap">${chartHTML(s)}${s.takeaway ? `<div class="takeaway">${esc(s.takeaway)}</div>` : ''}</div></section>${foot}`;
    case 'table': return `<section class="slide">${head(s.title)}<table class="tbl"><thead><tr>${(s.header || []).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(s.rows || []).slice(0, 7).map((r, k) => `<tr class="${k === (s.highlightRow ?? -1) ? 'hi' : ''}">${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>${s.note ? `<p class="conclusion">${esc(s.note)}</p>` : ''}</section>${foot}`;
    case 'quote': return `<section class="slide quote"><div class="qmark">“</div><blockquote>${esc(s.text)}</blockquote>${s.by ? `<cite>${esc(s.by)}</cite>` : ''}</section>${foot}`;
    case 'image': return `<section class="slide image ${s.side === 'right' ? 'flip' : ''}"><div class="art">${photo(s.caption || '配图')}</div><div class="copy">${head(s.title, s.lead)}${s.sub ? `<p class="sub">${esc(s.sub)}</p>` : ''}${s.caption ? `<p class="caption">${esc(s.caption)}</p>` : ''}</div></section>${foot}`;
    case 'closing': return `<section class="slide closing ${ctx.band ? 'band' : ''}"><h1>${esc(s.title)}</h1>${s.sub ? `<p class="sub">${esc(s.sub)}</p>` : ''}<div class="contacts">${(s.contacts || []).map(c => `<span>${esc(c)}</span>`).join('')}</div></section>${foot}`;
    default: return `<section class="slide">${head(s.title, s.lead)}</section>${foot}`;
  }
}
function chartHTML(s) {
  const cats = s.categories || [], series = (s.series || []).slice(0, 3), all = series.flatMap(x => x.values.map(Number)), max = MAX(all, 0);
  if (s.kind === 'donut') { const v = series[0]?.values[0] ?? 50; return `<div class="donut" style="--p:${Math.min(100, v)}"><div class="donut-val">${esc(v)}<small>${esc(series[0]?.name || '%')}</small></div></div>`; }
  if (s.kind === 'bar') return `<div class="bars h">${cats.map((c, i) => `<div class="row"><span class="cat">${esc(c)}</span><div class="track">${series.map((sr, k) => `<i class="s${k}" style="--w:${(sr.values[i] / max) * 100}%"></i>`).join('')}</div><span class="val">${esc(series[0]?.values[i] ?? '')}</span></div>`).join('')}</div>`;
  if (s.kind === 'line') { const W = 760, H = 300, pts = series.map(sr => sr.values.map((v, i) => [40 + i * (W - 80) / Math.max(1, cats.length - 1), H - 20 - (v / max) * (H - 50)])); return `<svg class="line" viewBox="0 0 ${W} ${H}">${cats.map((c, i) => `<text x="${40 + i * (W - 80) / Math.max(1, cats.length - 1)}" y="${H - 2}" text-anchor="middle" class="ax">${esc(c)}</text>`).join('')}${pts.map((p, k) => `<polyline class="l${k}" points="${p.map(x => x.join(',')).join(' ')}"/>${p.map(x => `<circle class="d${k}" cx="${x[0]}" cy="${x[1]}" r="6"/>`).join('')}`).join('')}${series.map((sr, k) => `<text x="${W - 60}" y="${20 + k * 22}" class="lg s${k}">${esc(sr.name)}</text>`).join('')}</svg>`; }
  return `<div class="bars v">${cats.map((c, i) => `<div class="col">${series.map((sr, k) => `<i class="s${k}" style="--h:${(sr.values[i] / max) * 100}%"><b>${esc(sr.values[i])}</b></i>`).join('')}<span class="cat">${esc(c)}</span></div>`).join('')}</div>`;
}

export function buildHTML(d) {
  const t = { ...DEF, ...(d.theme || {}) }, meta = d.meta || {}, slides = d.slides || [], n = slides.length;
  const [W, H] = t.size || [1280, 720];
  const lum = h => { const m = /^#(..)(..)(..)$/.exec(h); return m ? (+parseInt(m[1], 16) * 299 + +parseInt(m[2], 16) * 587 + +parseInt(m[3], 16) * 114) / 1000 : 200; };
  const dark = lum(t.bg) < 128, line = dark ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.12)';
  const body = slides.map((s, i) => slideHTML(s, i, n, { title: meta.title, by: meta.by, date: meta.date, band: !!t.band })).join('\n');
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(meta.title || d.zh || '')}</title>
<style>
:root{--bg:${t.bg};--surface:${t.surface};--ink:${t.ink};--muted:${t.muted};--accent:${t.accent};--accent-ink:${t.accentInk};--accent-2:${t.accent2};--r:${t.radius};--line:${line};--font:${FONTS[t.font] || FONTS.sans};--display:${FONTS[t.fontDisplay] || FONTS[t.font] || FONTS.sans};--s:${t.accent2}}
*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;background:${dark ? '#0b0d12' : '#e5e7eb'};body{font:16px/1.5 var(--font);color:var(--ink);display:grid;place-items:center;overflow:hidden}
#stage{position:relative;width:${W}px;height:${H}px;background:var(--bg);overflow:hidden;transform-origin:50% 50%;box-shadow:0 30px 80px -30px rgba(0,0,0,.5)}
.slide{position:absolute;inset:0;padding:64px 77px 70px;display:none;flex-direction:column;background:var(--bg)}
.slide.on{display:flex}.slide>*{animation:in .45s cubic-bezier(.22,1,.36,1) both}.slide>*:nth-child(2){animation-delay:.08s}.slide>*:nth-child(3){animation-delay:.16s}.slide>*:nth-child(4){animation-delay:.24s}@keyframes in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
h1{font-family:var(--display);font-size:44px;line-height:1.1;letter-spacing:-.02em;max-width:22ch}.lead{color:var(--muted);font-size:22px;margin-top:10px;max-width:60ch}.sub{color:var(--muted);font-size:22px;margin-top:14px}.kicker{font:700 14px/1 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:16px}
.foot{position:absolute;left:77px;right:77px;bottom:28px;display:flex;justify-content:space-between;font-size:12px;color:var(--muted);border-top:1px solid var(--line);padding-top:10px}
.cover{justify-content:flex-end}.cover h1{font-size:72px;max-width:18ch}.cover-art{position:absolute;right:0;top:0;width:46%;height:100%;padding:40px}.cover-art .ph{height:100%}.cover-copy{position:relative;max-width:54%}.cover-meta{margin-top:22px;color:var(--muted);font-size:14px}
.band::before{content:"";position:absolute;left:0;right:0;top:0;height:120px;background:var(--accent);clip-path:polygon(0 0,100% 0,100% 62%,0 100%);z-index:0}.band>*{position:relative}.band .kicker,.band h1{color:var(--accent-ink)}.band.cover .cover-copy h1{color:var(--accent-ink)}.band.cover{justify-content:flex-start;padding-top:150px}.band.cover .cover-copy h1{color:var(--ink);font-size:64px}.band.cover .kicker{color:var(--accent-ink)}
.section{justify-content:center}.big-num{font-family:var(--display);font-size:180px;font-weight:800;color:var(--accent);line-height:1;letter-spacing:-.04em}.section h1{font-size:56px;margin-top:8px}
.toc{list-style:none;margin-top:36px;display:grid;gap:14px}.toc li{display:flex;gap:22px;align-items:baseline;font-size:30px;font-weight:600;border-bottom:1px solid var(--line);padding-bottom:12px}.num{font-variant-numeric:tabular-nums;color:var(--accent);font-weight:800}
.bullets{list-style:none;margin-top:32px;display:grid;gap:20px}.bullets li{display:flex;gap:18px}.bullets .num{font-size:22px;min-width:36px}.bullets b{font-size:24px}.bullets p{color:var(--muted);font-size:18px;margin-top:4px}
.cards{display:grid;gap:18px;margin-top:36px;flex:1;align-content:start}.cards.c2{grid-template-columns:repeat(2,1fr)}.cards.c3{grid-template-columns:repeat(3,1fr)}.cards.c4{grid-template-columns:repeat(4,1fr)}.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:22px;position:relative}.card .ic{width:48px;height:48px;border-radius:12px;background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent);display:grid;place-items:center}.card .num{position:absolute;right:18px;top:16px;font-size:14px}.card b{display:block;font-size:20px;margin:14px 0 6px}.card p{color:var(--muted);font-size:16px}
.stats{display:grid;gap:18px;margin-top:36px}.stats.c2{grid-template-columns:repeat(2,1fr)}.stats.c3{grid-template-columns:repeat(3,1fr)}.stats.c4{grid-template-columns:repeat(4,1fr)}.stat{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:24px}.stat.hi{background:var(--accent);color:var(--accent-ink)}.stat.hi .l,.stat.hi .n{color:inherit;opacity:.85}.stat .v{font-size:52px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums}.stat .v small{font-size:20px;margin-left:4px}.stat .l{font-size:16px;font-weight:700}.stat .n{color:var(--muted);font-size:14px;margin-top:4px}
.conclusion{margin-top:auto;background:var(--surface);border-left:6px solid var(--accent);padding:14px 20px;font-weight:700;font-size:20px;border-radius:0 var(--r) var(--r) 0}
.compare{display:grid;grid-template-columns:1fr 70px 1fr;align-items:center;gap:0;margin-top:36px;flex:1}.side{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:26px;height:100%;display:flex;flex-direction:column;justify-content:center}.side.hi{border:2px solid var(--accent)}.side h2{font-size:24px;margin-bottom:16px}.side ul{list-style:none;display:grid;gap:10px}.side li{display:flex;gap:10px;align-items:center;font-size:18px}.mk{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;flex:none}.mk.bad{background:#fee2e2;color:#b91c1c}.mk.ok{background:#dcfce7;color:#15803d}.vs{font-family:var(--display);font-weight:900;font-size:28px;text-align:center;color:var(--accent)}
.chart-wrap{flex:1;display:flex;flex-direction:column;margin-top:28px;min-height:0;padding-bottom:30px}.bars.v{flex:1;display:flex;align-items:flex-end;gap:36px;padding:0 20px;border-bottom:2px solid var(--line)}.bars .col{flex:1;display:flex;gap:8px;align-items:flex-end;height:100%;position:relative}.bars i{display:block;flex:1;background:var(--accent);border-radius:6px 6px 0 0;height:var(--h);transform-origin:50% 100%;animation:grow .9s cubic-bezier(.22,1,.36,1) both .2s;position:relative}.bars i.s1{background:var(--s)}.bars i b{position:absolute;top:-26px;left:0;right:0;text-align:center;font-size:14px;color:var(--ink)}.bars .cat{position:absolute;left:0;right:0;bottom:-28px;text-align:center;color:var(--muted);font-size:15px}@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.bars.h{display:grid;gap:16px;flex:1;align-content:center}.bars .row{display:grid;grid-template-columns:120px 1fr 70px;align-items:center;gap:14px}.bars .track{height:34px;background:var(--surface);border-radius:6px;display:flex;overflow:hidden}.bars .track i{display:block;height:100%;width:var(--w);background:var(--accent);transform-origin:0 50%;animation:growx .9s cubic-bezier(.22,1,.36,1) both .2s}.bars .track i.s1{background:var(--s)}@keyframes growx{from{transform:scaleX(0)}to{transform:scaleX(1)}}.bars .val{font-variant-numeric:tabular-nums;font-weight:700;text-align:right}
svg.line{width:100%;height:100%;flex:1}.line .ax{font-size:14px;fill:var(--muted)}.line polyline{fill:none;stroke:var(--accent);stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1200;stroke-dashoffset:1200;animation:draw 1.4s ease-out both .2s}.line polyline.l1{stroke:var(--s)}.line circle{fill:var(--bg);stroke:var(--accent);stroke-width:4}.line circle.d1{stroke:var(--s)}.line .lg{font-size:14px;font-weight:700;fill:var(--accent)}.line .lg.s1{fill:var(--s)}@keyframes draw{to{stroke-dashoffset:0}}
.donut{width:320px;height:320px;border-radius:50%;background:conic-gradient(var(--accent) calc(var(--p) * 1%),var(--surface) 0);margin:auto;position:relative;display:grid;place-items:center}.donut::before{content:"";position:absolute;inset:50px;border-radius:50%;background:var(--bg)}.donut-val{position:relative;font-size:64px;font-weight:800}.donut-val small{font-size:20px;color:var(--muted);margin-left:6px}
.takeaway{margin-top:18px;background:var(--surface);border-left:6px solid var(--accent);padding:12px 18px;font-weight:700;border-radius:0 var(--r) var(--r) 0}
.tbl{width:100%;border-collapse:collapse;margin-top:30px;font-size:18px}.tbl th{text-align:left;color:var(--muted);font-weight:700;font-size:14px;letter-spacing:.06em;text-transform:uppercase;border-bottom:2px solid var(--line);padding:12px 14px}.tbl td{padding:14px;border-bottom:1px solid var(--line)}.tbl tr.hi td{background:color-mix(in srgb,var(--accent) 14%,transparent);font-weight:700}
.quote{justify-content:center;align-items:flex-start;padding:90px 120px}.qmark{font-family:var(--display);font-size:200px;line-height:.6;color:var(--accent)}.quote blockquote{font-family:var(--display);font-size:44px;line-height:1.3;max-width:24ch;margin-top:10px}.quote cite{display:block;margin-top:26px;color:var(--muted);font-style:normal;font-size:18px}
.image{flex-direction:row;gap:44px;padding:60px}.image .art{flex:1.1}.image .copy{flex:1;display:flex;flex-direction:column;justify-content:center}.image.flip{flex-direction:row-reverse}.ph{aspect-ratio:4/3;border-radius:var(--r);background:var(--surface);display:grid;place-items:center;gap:10px;color:var(--muted);text-align:center}.caption{color:var(--muted);font-size:14px;margin-top:12px}
.closing{justify-content:center}.closing h1{font-size:64px}.contacts{display:flex;gap:22px;margin-top:30px;color:var(--muted)}
#hud{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:8px;z-index:5}#hud i{width:8px;height:8px;border-radius:50%;background:var(--line);cursor:pointer}#hud i.on{background:var(--accent)}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media print{html,body{overflow:visible;background:#fff}#stage{transform:none!important;box-shadow:none}#hud{display:none}.slide{display:flex!important;position:relative;page-break-after:always}}
</style></head><body><div id="stage">${body}<div id="hud">${slides.map((_, i) => `<i data-i="${i}"></i>`).join('')}</div></div>
<script>
(function(){var slides=[].slice.call(document.querySelectorAll('.slide')),dots=[].slice.call(document.querySelectorAll('#hud i')),cur=-1,n=slides.length;
function show(i){i=Math.max(0,Math.min(n-1,i));if(i===cur)return;slides.forEach(function(s,k){s.classList.toggle('on',k===i);if(k===i){s.querySelectorAll('h1,.lead,.lead~*,.card,.stat,.conclusion,.side,.bars,.line,.donut,.tbl,.qmark,.contacts').forEach(function(el){el.style.animation='none';void el.offsetWidth;el.style.animation=''})}});dots.forEach(function(d,k){d.classList.toggle('on',k===i)});cur=i;try{localStorage.setItem('deck:'+location.pathname,String(i))}catch(e){}}
function fit(){var s=Math.min(innerWidth/${W},innerHeight/${H});document.getElementById('stage').style.transform='scale('+s+')'}
addEventListener('resize',fit);fit();addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k===' '||k==='PageDown'||k==='Enter')show(cur+1);else if(k==='ArrowLeft'||k==='PageUp'||k==='Backspace')show(cur-1);else if(k==='Home')show(0);else if(k==='End')show(n-1);else if(k==='p'||k==='P'){(document.fullscreenElement?document.exitFullscreen():document.getElementById('stage').requestFullscreen())}else if(k>='1'&&k<='9')show(+k-1);if([' ','ArrowRight','ArrowLeft','PageDown','PageUp'].indexOf(k)>=0)e.preventDefault()});
addEventListener('click',function(e){var d=e.target.closest('#hud i');if(d)show(+d.dataset.i)});
document.getElementById('stage').addEventListener('click',function(e){if(!e.target.closest('a,button'))show(cur+1)});
var marks=[];for(var i=0;i<n;i++)marks.push(i+0.5);
window.__ms={meta:{width:${W},height:${H},fps:30,duration:n,bpm:120},marks:marks,seek:function(t){show(Math.floor(Math.max(0,Math.min(n-1,Math.floor(t)))))}};
var start=0;try{var q=location.search.match(/render=1/);if(q){document.getElementById('hud').style.display='none'}if(!q){var v=parseInt(localStorage.getItem('deck:'+location.pathname));if(!isNaN(v))start=v}}catch(e){}
show(start);
})();
</script></body></html>`;
}
async function main() {
  if (argv.includes('--list')) {
    const dir = path.join(HERE, 'decks'); if (!fs.existsSync(dir)) return console.log('没有 decks/ 目录');
    for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) { try { const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); console.log(`${d.id.padEnd(40)} ${d.kind || '-'}  ${d.zh || ''}`); } catch {} }
    return;
  }
  const file = argv.find((a, i) => !a.startsWith('--') && !(i > 0 && argv[i - 1].startsWith('--')));
  if (!file || !opt('out')) { console.error('用法: node build.mjs <deck.json> --out <dir> [--pdf <file.pdf>]  |  node build.mjs --list'); process.exit(2); }
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  const out = path.resolve(opt('out')); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'deck.html'), buildHTML(d));
  console.log(`${path.join(out, 'deck.html')}  (${d.slides?.length || 0} 页, ${d.id})`);
  if (opt('pdf')) {
    const pw = path.join(HERE, '..', '..', 'xiaoma-studio', 'engine', 'node_modules', 'playwright-core');
    if (!fs.existsSync(pw)) { console.log('未安装 playwright-core（xiaoma-studio/engine 里 npm install 后可用 --pdf）'); return; }
    const { chromium } = createRequire(import.meta.url)(pw);
    const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--allow-file-access-from-files'] });
    const page = await browser.newPage({ viewport: { width: d.theme?.size?.[0] || 1280, height: d.theme?.size?.[1] || 720 } });
    await page.goto('file://' + path.join(out, 'deck.html'), { waitUntil: 'load' }); await page.waitForTimeout(300);
    const n = await page.evaluate(() => window.__ms.meta.duration);
    await page.emulateMedia({ media: 'screen' });
    await page.pdf({ path: path.resolve(opt('pdf')), width: (d.theme?.size?.[0] || 1280) + 'px', height: (d.theme?.size?.[1] || 720) + 'px', printBackground: true, preferCSSPageSize: false });
    await browser.close(); console.log('PDF', opt('pdf'), `（${n} 页）`);
  }
}
if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) main().catch(e => { console.error(e); process.exit(1); });
