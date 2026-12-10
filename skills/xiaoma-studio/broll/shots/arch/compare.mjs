// 对比：A vs B 的六种讲法。panels（双面板滑入 + VS 爆出 + 胜方描边打勾）、matrix（逐行落位 + 勾叉翻出 + 胜列高亮）、
// verdict（红叉划掉 / 绿勾两行大字）、quadrant（四象限定位，右上亮起）、before-after（滑动分割的前后画面）、sliders（两档价格滑轨 + 包含项逐条出现）
// data: { title, left:{title, items, price?, per?, label?, level?, tag?}, right:{...}, verdict?, rows?:[{dimension, a, b}], axes?, quadrants? }
// options: style: panels|matrix|verdict|quadrant|before-after|sliders, winner: left|right, presenter
import { layout, wrap, header, headerJS, baseCSS, esc, icon, landIn, popIn, resolveIn } from './_layout.mjs';

const DEF = {
  title: '个人版 vs 团队版',
  left: { title: '个人版', price: '¥0', items: ['单人使用', '基础模板', '社区支持'] },
  right: { title: '团队版', price: '¥999', per: '/年', items: ['10 人协作', '全部模板', '专属客户成功'] },
  verdict: '人多、要品牌管控，直接上团队版',
  rows: [{ dimension: '协作人数', a: '1 人', b: '10 人' }, { dimension: '模板库', a: '基础 50 套', b: '全部 300+ 套' }, { dimension: '支持', a: '社区答疑', b: '1 对 1 客户成功' }],
};
const STYLES = ['panels', 'matrix', 'verdict', 'quadrant', 'before-after', 'sliders'];
const svg = (p, size, sw = 2.4) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const cross = (size, sw = 2.6) => svg('<path d="M6 6l12 12M18 6L6 18"/>', size, sw);
const photo = (size, sw = 1.6) => svg('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-9 9"/>', size, sw);
const chev = (dir, size) => svg(dir < 0 ? '<path d="M14 6l-6 6 6 6"/>' : '<path d="M10 6l6 6-6 6"/>', size, 2.6);
// 粗估文字宽度：CJK 1em，其余 .56em
const estW = (s, f) => [...String(s ?? '')].reduce((a, c) => a + (/[\u2e80-\uffff]/.test(c) ? 1 : .56), 0) * f;
const fit = (max, min, ok) => { let f = max; while (f > min && !ok(f)) f -= 2; return f; };
// 列表总高（按可用宽度估算换行）
const blockH = (arr, f, w, gap) => arr.reduce((a, t) => a + Math.max(1, Math.ceil(estW(t, f) / Math.max(40, w))) * f * 1.3, 0) + Math.max(0, arr.length - 1) * gap;
const itemsHTML = (arr, f, { ok = false } = {}) => arr.map(t => `<div class="ar-it" style="display:flex;align-items:center;gap:${Math.round(f * .5)}px;font-size:${f}px;line-height:1.3;color:var(--ink)"><span class="ar-mk" style="flex:none;display:inline-flex;color:${ok ? 'var(--ar-good)' : 'var(--muted)'}">${ok ? icon('check', Math.round(f * .82), 2.6) : `<i style="display:block;width:${Math.round(f * .32)}px;height:${Math.round(f * .32)}px;border-radius:50%;background:currentColor"></i>`}</span><span>${esc(t)}</span></div>`).join('');
// 胜方强调：描边环 + 角标打勾
const ring = (id) => `<div id="${id}" style="position:absolute;inset:-5px;border:4px solid var(--accent);border-radius:26px;opacity:0;pointer-events:none"></div>`;
const badge = (id, corner) => `<div id="${id}" style="position:absolute;top:-18px;${corner}:-18px;width:60px;height:60px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;box-shadow:var(--shadow)">${icon('check', 32, 2.8)}</div>`;
const ringJS = (id, at) => `tl.fromTo('#${id}',{opacity:0,scale:.94},{opacity:1,scale:1,duration:.5,ease:'power2.out'},${at});`;

export function build(ctx, o) {
  const L = layout(ctx, o);
  const d = { ...DEF, ...(o.data || {}) };
  const side = k => ({ ...DEF[k], ...(d[k] || {}), items: ((d[k] && d[k].items) || DEF[k].items).slice(0, 6) });
  const A = side('left'), B = side('right'), S = [A, B];
  const rows = (Array.isArray(d.rows) && d.rows.length ? d.rows : DEF.rows).slice(0, 6);
  const style = STYLES.includes(o.style) ? o.style : 'panels';
  const win = o.winner === 'left' ? 0 : 1;
  const { w: W, h: H } = L.box, P = L.P;
  // 标题区高度：按 kicker / 标题行数 / 副行估算，避免压到内容
  const fz = P ? 56 : 64, hasHead = !!(d.title || d.kicker || d.sub);
  const tLines = d.title ? Math.min(2, Math.ceil(estW(d.title, fz) / W)) : 0;
  const headH = hasHead ? (d.kicker ? (P ? 36 : 40) : 0) + tLines * Math.round(fz * 1.08) + (d.sub ? (P ? 56 : 60) : 0) + (P ? 44 : 52) : 0;
  const head = hasHead ? header({ ...o, data: d, P }, { size: fz }) : '';
  const g = P ? 18 : 22;
  // 结论条（底部，按字数定 1–2 行）
  let vf = P ? 32 : 30, vLines = 0;
  if (d.verdict) { const tw = W - 2 * (P ? 24 : 30) - 100 - 20; vLines = Math.ceil(estW(d.verdict, vf) / tw); while (vLines > 2 && vf > 22) { vf -= 2; vLines = Math.ceil(estW(d.verdict, vf) / tw); } }
  const vH = vLines ? Math.round(vLines * vf * 1.3 + (P ? 28 : 24)) + g : 0;
  const RH = H - headH - vH;
  const ver = vLines ? `<div class="ar-panel" id="ar-verdict" style="position:absolute;left:0;bottom:0;width:${W}px;height:${vH - g}px;display:flex;align-items:center;gap:${P ? 16 : 20}px;padding:0 ${P ? 24 : 30}px"><span class="ar-tag" style="flex:none;height:${P ? 40 : 38}px;font-size:${P ? 22 : 20}px">结论</span><span style="font-size:${vf}px;font-weight:700;line-height:1.3;color:var(--ink)">${esc(d.verdict)}</span></div>` : '';
  const verJS = at => vLines ? resolveIn('#ar-verdict', at, { y: 18, blur: 10, dur: .6 }) : '';
  let inner = '', css = baseCSS(o) + `.ar-root{--ar-bad:color-mix(in srgb,#ff4d4f 84%,var(--canvas-ink));--ar-good:color-mix(in srgb,#22c55e 82%,var(--canvas-ink));--ar-bad-bg:color-mix(in srgb,#ff4d4f 16%,transparent);--ar-good-bg:color-mix(in srgb,#22c55e 16%,transparent);}.ar-it{min-width:0;}`;
  let js = headerJS(0.1);

  if (style === 'panels') {
    const vsD = P ? 84 : 104, gPan = P ? 76 : 96, pad = P ? 26 : 34;
    const pw = P ? W : (W - gPan) / 2, ph = P ? (RH - gPan) / 2 : RH;
    const tF = fit(P ? 44 : 50, 28, f => S.every(s => estW(s.title, f) <= pw - 2 * pad - 18 - f * .5));
    const itF = fit(P ? 34 : 36, 20, f => S.every(s => blockH(s.items, f, pw - 2 * pad - 18 - f, P ? 8 : 12) <= ph - 2 * pad - tF * 1.2 - (P ? 18 : 24)));
    const panel = (s, i) => `<div class="ar-card" id="ar-p${i}" style="position:absolute;${P ? `left:0;top:${headH + Math.round(i * (ph + gPan))}px` : `top:${headH}px;${i ? 'right' : 'left'}:0`};width:${Math.round(pw)}px;height:${Math.round(ph)}px;padding:${pad}px ${pad + 6}px;display:flex;flex-direction:column;opacity:0">${i === win ? ring(`ar-w${i}`) + badge(`ar-c${i}`, i ? 'right' : 'left') : ''}
      <div style="display:flex;align-items:baseline;gap:12px"><span style="font:700 ${Math.round(tF * .44)}px/1 var(--mono);letter-spacing:.12em;color:var(--muted)">${i ? 'B' : 'A'}</span><span style="font-size:${tF}px;font-weight:700;line-height:1.15;color:var(--ink)">${esc(s.title)}</span></div>
      <div id="ar-l${i}" style="margin-top:${P ? 18 : 24}px;flex:1;display:flex;flex-direction:column;justify-content:center;gap:${P ? 8 : 12}px">${itemsHTML(s.items, itF)}</div></div>`;
    const vsT = P ? headH + ph + (gPan - vsD) / 2 : headH + (RH - vsD) / 2;
    inner = `${head}${panel(A, 0)}${panel(B, 1)}<div id="ar-vs" style="position:absolute;left:${Math.round((W - vsD) / 2)}px;top:${Math.round(vsT)}px;width:${vsD}px;height:${vsD}px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-size:${Math.round(vsD * .42)}px;font-weight:800;font-style:italic;letter-spacing:-.04em;box-shadow:var(--shadow);opacity:0">VS</div>${ver}`;
    js += `tl.fromTo('#ar-p0',{opacity:0,x:${P ? 0 : -110},y:${P ? -40 : 0}},{opacity:1,x:0,y:0,duration:.75,ease:'expo.out'},0.4);` +
      `tl.fromTo('#ar-p1',{opacity:0,x:${P ? 0 : 110},y:${P ? 40 : 0}},{opacity:1,x:0,y:0,duration:.75,ease:'expo.out'},0.52);` +
      `tl.from('#ar-p0 .ar-it',{opacity:0,y:16,duration:.45,ease:'power3.out',stagger:.11},1.0);tl.from('#ar-p1 .ar-it',{opacity:0,y:16,duration:.45,ease:'power3.out',stagger:.11},1.12);` +
      `tl.fromTo('#ar-vs',{opacity:0,scale:0,rotation:-24},{opacity:1,scale:1,rotation:0,duration:.62,ease:'back.out(2.6)'},2.0);` +
      ringJS(`ar-w${win}`, 2.9) + popIn(`#ar-c${win}`, 3.05, { from: 0, dur: .5 }) +
      `tl.to('#ar-l${1 - win}',{opacity:.55,duration:.5},3.15);` + verJS(3.6);
  } else if (style === 'matrix') {
    const n = rows.length, hdrH = P ? 64 : 68, c0 = Math.round(W * (P ? .3 : .34)), cw = Math.round((W - c0) / 2), pad = P ? 22 : 28, cx = P ? 16 : 20;
    const rh = Math.min(P ? 150 : 124, Math.floor((RH - hdrH - g * n) / n));
    const tableH = hdrH + n * (rh + g), ty = headH + Math.max(0, Math.round((RH - tableH) / 2)), colX = i => Math.round(c0 + i * cw);
    const dimF = fit(P ? 34 : 32, 20, f => rows.every(r => estW(r.dimension, f) <= c0 - 2 * pad - 2 * cx));
    const cellF = fit(P ? 32 : 30, 18, f => rows.every(r => [r.a, r.b].every(v => estW(v, f) <= cw - 2 * cx - f * 1.4 - 10)));
    const th = i => `<div class="ar-th" style="padding:0 ${cx}px;font-size:${dimF + 2}px;font-weight:700;line-height:1.2;color:${i === win ? 'var(--accent)' : 'var(--ink)'}">${esc(S[i].title)}</div>`;
    const hl = 1.7 + n * 0.24 + 0.4;
    inner = `${head}<div id="ar-tbl" style="position:absolute;left:0;top:${ty}px;width:${W}px;height:${tableH}px">
      <div id="ar-colhl" style="position:absolute;left:${colX(win)}px;top:0;width:${cw}px;height:${tableH}px;background:var(--accent);opacity:0;border-radius:18px;pointer-events:none;z-index:2"></div>
      <div id="ar-hbar" style="position:absolute;left:${colX(win) + cx}px;top:${hdrH - 10}px;width:${cw - 2 * cx}px;height:4px;border-radius:2px;background:var(--accent);transform:scaleX(0);transform-origin:left center"></div>
      <div style="position:absolute;left:0;top:0;width:${W}px;height:${hdrH - 10}px;display:grid;grid-template-columns:${c0}px 1fr 1fr;align-items:end;padding:0 ${pad}px"><div class="ar-th" style="padding:0 ${cx}px;font:700 ${Math.round(dimF * .62)}px/1.2 var(--mono);letter-spacing:.12em;color:var(--muted)">${esc(d.dimLabel || '维度')}</div>${th(0)}${th(1)}</div>` +
      rows.map((r, i) => `<div class="ar-card" id="ar-r${i}" style="position:absolute;left:0;top:${hdrH + i * (rh + g)}px;width:${W}px;height:${rh}px;display:grid;grid-template-columns:${c0}px 1fr 1fr;align-items:center;padding:0 ${pad}px">
        <div style="padding:0 ${cx}px;font-size:${dimF}px;font-weight:700;line-height:1.2;color:var(--ink)">${esc(r.dimension)}</div>${[r.a, r.b].map((v, j) => `<div id="ar-m${i}${j}" style="padding:0 ${cx}px;display:flex;align-items:center;gap:${Math.round(cellF * .5)}px;font-size:${cellF}px;line-height:1.2;color:${j === win ? 'var(--ink)' : 'color-mix(in srgb,var(--muted) 45%,var(--ink))'}"><span class="ar-mk" style="flex:none;display:inline-flex;align-items:center;justify-content:center;width:${Math.round(cellF * .84)}px;height:${Math.round(cellF * .84)}px;border-radius:50%;color:${j === win ? 'var(--ar-good)' : 'var(--ar-bad)'};background:${j === win ? 'var(--ar-good-bg)' : 'var(--ar-bad-bg)'}">${j === win ? icon('check', Math.round(cellF * .5), 2.8) : cross(Math.round(cellF * .46), 2.8)}</span><span>${esc(v)}</span></div>`).join('')}</div>`).join('') + `</div>${ver}`;
    js += `tl.from('.ar-th',{opacity:0,y:14,duration:.5,ease:'power3.out',stagger:.1},0.45);` +
      rows.map((r, i) => `tl.from('#ar-r${i}',{opacity:0,y:30,duration:.55,ease:'expo.out'},${(0.6 + i * 0.26).toFixed(2)});`).join('') +
      rows.map((r, i) => `tl.from('#ar-m${i}0 .ar-mk,#ar-m${i}1 .ar-mk',{opacity:0,rotationX:-90,y:10,transformOrigin:'50% 100%',duration:.45,ease:'back.out(2)'},${(1.7 + i * 0.24).toFixed(2)});`).join('') +
      `tl.fromTo('#ar-colhl',{opacity:0},{opacity:.13,duration:.55,ease:'power2.out'},${hl.toFixed(2)});tl.fromTo('#ar-hbar',{scaleX:0},{scaleX:1,duration:.55,ease:'power3.out'},${hl.toFixed(2)});` + verJS(hl + 0.6);
  } else if (style === 'verdict') {
    const rowH = (RH - g) / 2, isz = P ? 116 : 136, pad = P ? 28 : 40, gap = P ? 24 : 32, textW = W - 2 * pad - isz - gap;
    const bigF = fit(P ? 72 : 92, 36, f => S.every(s => estW(s.title, f) <= textW));
    const subF = fit(P ? 32 : 34, 20, f => S.every(s => estW(s.items.join(' · '), f) <= textW));
    const bar = Math.max(6, Math.round(bigF * .09));
    const row = (s, i) => { const ok = i === win, w = Math.min(textW, Math.ceil(estW(s.title, bigF))); return `<div class="ar-card" id="ar-v${i}" style="position:absolute;left:0;top:${headH + Math.round(i * (rowH + g))}px;width:${W}px;height:${Math.round(rowH)}px;display:flex;align-items:center;gap:${gap}px;padding:0 ${pad}px;${ok ? `border-color:color-mix(in srgb,var(--ar-good) 55%,var(--lm-panel-border));background:linear-gradient(90deg,var(--ar-good-bg),var(--lm-card-bg) 55%)` : ''}">
        <div id="ar-i${i}" style="flex:none;width:${isz}px;height:${isz}px;border-radius:50%;display:grid;place-items:center;background:${ok ? 'var(--ar-good)' : 'var(--ar-bad)'};color:var(--canvas);box-shadow:var(--shadow)">${ok ? icon('check', Math.round(isz * .56), 2.6) : cross(Math.round(isz * .5), 2.6)}</div>
        <div style="min-width:0"><div style="position:relative;display:inline-block"><span style="font-size:${bigF}px;font-weight:700;line-height:1.1;letter-spacing:-.03em;color:${ok ? 'var(--ink)' : 'var(--muted)'}">${esc(s.title)}</span>${ok ? '' : `<span id="ar-strike" style="position:absolute;left:-10px;top:${Math.round((bigF * 1.1 - bar) / 2)}px;width:${w + 20}px;height:${bar}px;border-radius:6px;background:var(--ar-bad);transform:scaleX(0);transform-origin:left center"></span>`}</div>
        <div class="ar-sub2" style="margin-top:12px;font-size:${subF}px;line-height:1.3;color:var(--muted)">${esc(s.items.join(' · '))}</div></div></div>`; };
    inner = `${head}${row(A, 0)}${row(B, 1)}${ver}`;
    js += landIn('#ar-v0', 0.4, { y: 40, tilt: 10 }) + popIn('#ar-i0', 0.7, { from: .2, dur: .5 }) +
      `tl.fromTo('#ar-strike',{scaleX:0},{scaleX:1,duration:.55,ease:'power3.inOut'},1.6);tl.from('#ar-v0 .ar-sub2',{opacity:0,y:10,duration:.4},1.9);` +
      landIn('#ar-v1', 2.3, { y: 40, tilt: 10 }) + popIn('#ar-i1', 2.6, { from: .2, dur: .5 }) +
      `tl.from('#ar-v1 .ar-sub2',{opacity:0,y:10,duration:.4},3.0);` + verJS(3.7);
  } else if (style === 'quadrant') {
    const qs = Math.min(W, RH), qx = Math.round((W - qs) / 2), qy = headH + Math.round((RH - qs) / 2), m = P ? 56 : 48, half = Math.round(qs / 2);
    const ax = { x: '投入 →', y: '回报 ↑', ...(d.axes || {}) };
    const ql = Array.isArray(d.quadrants) && d.quadrants.length === 4 ? d.quadrants : ['投入高 · 回报低', '投入高 · 回报高', '投入低 · 回报低', '投入低 · 回报高'];
    const qF = P ? 26 : 24, tF = P ? 42 : 40, bw = Math.round(half - m - 44), avail = half - m - 44 - 20 - tF * 1.2 - 12;
    const itF = fit(P ? 34 : 32, 18, f => S.every(s => blockH(s.items, f, bw - f, 6) <= avail));
    const blk = (s, i, cls) => `<div id="ar-qb${i}" class="${cls}" style="position:absolute;${i ? `left:${half + 22}px;top:${m + 46}px` : `left:${m + 22}px;bottom:${m + 18}px`};width:${bw}px"><div style="font-size:${tF}px;font-weight:700;line-height:1.15;color:${i ? 'var(--accent)' : 'var(--ink)'};margin-bottom:12px">${esc(s.title)}</div><div style="display:flex;flex-direction:column;gap:6px">${itemsHTML(s.items, itF)}</div></div>`;
    inner = `${head}<div id="ar-q" style="position:absolute;left:${qx}px;top:${qy}px;width:${qs}px;height:${qs}px;opacity:0">
      <div id="ar-qlite" style="position:absolute;left:${half}px;top:0;width:${qs - half}px;height:${half}px;background:var(--accent);opacity:0;border-radius:0 22px 0 0"></div>
      <div id="ar-qax" style="position:absolute;left:${half - 1.5}px;top:${m}px;width:3px;height:${qs - 2 * m}px;border-radius:2px;background:var(--ink);opacity:.45;transform-origin:50% 50%"></div>
      <div id="ar-qay" style="position:absolute;left:${m}px;top:${half - 1.5}px;width:${qs - 2 * m}px;height:3px;border-radius:2px;background:var(--ink);opacity:.45;transform-origin:50% 50%"></div>
      <div class="ar-ql qdim" style="left:18px;top:14px">${esc(ql[0])}</div><div class="ar-ql" style="right:18px;top:14px;color:var(--accent)">${esc(ql[1])}</div><div class="ar-ql qdim" style="left:18px;bottom:14px">${esc(ql[2])}</div><div class="ar-ql qdim" style="right:18px;bottom:14px">${esc(ql[3])}</div>
      <div class="ar-ql" style="right:${m}px;top:${half + 14}px">${esc(ax.x)}</div><div class="ar-ql" style="left:${half - 14}px;top:${m - 6}px;transform:translate(-100%,-100%)">${esc(ax.y)}</div>
      ${blk(A, 0, 'qdim')}${blk(B, 1, '')}</div>${ver}`;
    css += `.ar-ql{position:absolute;font:600 ${qF}px/1.2 var(--mono);letter-spacing:.04em;color:var(--muted);white-space:nowrap;}`;
    js += `tl.fromTo('#ar-q',{opacity:0},{opacity:1,duration:.4},0.4);tl.from('#ar-qax',{scaleY:0,duration:.6,ease:'power3.out'},0.55);tl.from('#ar-qay',{scaleX:0,duration:.6,ease:'power3.out'},0.7);` +
      `tl.from('.ar-ql',{opacity:0,y:8,duration:.4,ease:'power3.out',stagger:.07},0.95);` +
      landIn('#ar-qb0', 1.5, { y: 26, tilt: 0, dur: .6 }) + `tl.from('#ar-qb0 .ar-it',{opacity:0,x:-14,duration:.4,ease:'power3.out',stagger:.12},1.7);` +
      landIn('#ar-qb1', 2.2, { y: 26, tilt: 0, dur: .6 }) + `tl.from('#ar-qb1 .ar-it',{opacity:0,x:14,duration:.4,ease:'power3.out',stagger:.12},2.4);` +
      `tl.to('#ar-qlite',{opacity:.14,duration:.5,ease:'power2.out'},3.2);tl.to('.qdim',{opacity:.4,duration:.5},3.3);` + verJS(3.8);
  } else if (style === 'before-after') {
    const fw = P ? W : Math.min(W, Math.round(RH * 1.9)), fh = RH, fx = Math.round((W - fw) / 2), tb = P ? 28 : 26, tagF = P ? 26 : 24, tagH = P ? 48 : 44, iSz = P ? 150 : 170;
    const labA = A.label || '之前', labB = B.label || '现在';
    const stripes = 'repeating-linear-gradient(135deg,color-mix(in srgb,var(--ink) 9%,transparent) 0 16px,transparent 16px 32px)';
    inner = `${head}<div id="ar-ba" style="position:absolute;left:${fx}px;top:${headH}px;width:${fw}px;height:${fh}px">
      <div style="position:absolute;inset:0;border-radius:26px;overflow:hidden;border:var(--lm-panel-border);box-shadow:var(--lm-panel-shadow)">
        <div style="position:absolute;inset:0;background:var(--surface-2)">
          <div style="position:absolute;inset:0;background:radial-gradient(circle at ${P ? '50% 72%' : '74% 42%'},color-mix(in srgb,var(--accent) 60%,transparent),transparent 62%);opacity:.55"></div>
          <div style="position:absolute;${P ? 'left:0;bottom:0;width:100%;height:50%' : 'right:0;top:0;width:50%;height:100%'};display:grid;place-items:center;color:var(--ink);opacity:.85">${photo(iSz, 1.5)}</div>
          <div class="ar-bat" style="position:absolute;right:${tb}px;${P ? 'bottom' : 'top'}:${tb}px;height:${tagH}px;padding:0 20px;border-radius:999px;display:inline-flex;align-items:center;background:var(--accent);color:var(--accent-ink);font-size:${tagF}px;font-weight:700">${esc(labB)}</div>
        </div>
        <div id="ar-before" style="position:absolute;left:0;top:0;${P ? 'width:100%;height:0' : 'height:100%;width:0'};overflow:hidden">
          <div style="position:absolute;left:0;top:0;width:${fw}px;height:${fh}px;background:var(--surface-2)">
            <div style="position:absolute;inset:0;background:${stripes}"></div>
            <div style="position:absolute;${P ? 'left:0;top:0;width:100%;height:50%' : 'left:0;top:0;width:50%;height:100%'};display:grid;place-items:center;color:var(--muted)">${icon('play', iSz, 1.3)}</div>
            <div style="position:absolute;left:${tb}px;top:${tb}px;height:${tagH}px;padding:0 20px;border-radius:999px;display:inline-flex;align-items:center;background:var(--canvas);color:var(--canvas-ink);font-size:${tagF}px;font-weight:700">${esc(labA)}</div>
          </div>
        </div>
        <div id="ar-hd" style="position:absolute;left:0;top:0;${P ? 'width:100%;height:4px;transform:translateY(-2px)' : 'width:4px;height:100%;transform:translateX(-2px)'};background:var(--canvas-ink);opacity:0">
          <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)${P ? ' rotate(90deg)' : ''};width:66px;height:66px;border-radius:50%;background:var(--canvas-ink);color:var(--canvas);display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:var(--shadow)">${chev(-1, 22)}${chev(1, 22)}</div>
        </div>
      </div></div>${ver}`;
    js += landIn('#ar-ba', 0.4, { y: 44, tilt: 12, dur: .8 }) + popIn('.ar-bat', 1.0, { from: .5, dur: .45 }) +
      `tl.fromTo('#ar-hd',{opacity:0},{opacity:1,duration:.3},1.4);` +
      (P ? `tl.fromTo('#ar-before',{height:'0%'},{height:'50%',duration:1.1,ease:'power3.inOut'},1.55);tl.fromTo('#ar-hd',{top:'0%'},{top:'50%',duration:1.1,ease:'power3.inOut'},1.55);`
        : `tl.fromTo('#ar-before',{width:'0%'},{width:'50%',duration:1.1,ease:'power3.inOut'},1.55);tl.fromTo('#ar-hd',{left:'0%'},{left:'50%',duration:1.1,ease:'power3.inOut'},1.55);`) + verJS(3.3);
  } else { // sliders：两档价格沿竖向滑轨滑入位（左低右高），下方包含项逐条出现，胜方描边
    const tw = (W - g) / 2, pad = P ? 24 : 30, tF = P ? 40 : 42, priceF = P ? 50 : 48, gapIt = P ? 8 : 10;
    const its = [A.items.slice(0, 3), B.items.slice(0, 3)], n = Math.max(its[0].length, its[1].length, 1);
    const inner_ = tw - 2 * pad - 10;
    const itF = fit(P ? 32 : 30, 18, f => its.every(a => a.every(t => estW(t, f) <= inner_ - f)));
    const titleH = Math.round(tF * 1.2), itemsH = Math.round(n * itF * 1.3 + (n - 1) * gapIt), sp = P ? 18 : 22;
    const th = RH - 2 * pad - titleH - itemsH - 2 * sp, trackH = Math.max(80, th - 10), lv = [A.level ?? .3, B.level ?? .78];
    const tier = (s, i) => `<div class="ar-card" id="ar-s${i}" style="position:absolute;top:${headH}px;${i ? 'right' : 'left'}:0;width:${Math.round(tw)}px;height:${Math.round(RH)}px;padding:${pad}px ${pad + 5}px">${i === win ? ring(`ar-w${i}`) : ''}
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><span style="font-size:${tF}px;font-weight:700;line-height:1.2;color:var(--ink)">${esc(s.title)}</span>${s.tag ? `<span class="ar-tag" style="height:${P ? 36 : 34}px;font-size:${P ? 20 : 18}px;padding:0 12px">${esc(s.tag)}</span>` : ''}</div>
      <div style="position:relative;height:${th}px;margin-top:${sp}px">
        <div class="ar-track" style="position:absolute;left:50%;bottom:0;width:14px;height:${trackH}px;margin-left:-7px;border-radius:7px;background:color-mix(in srgb,var(--ink) 14%,transparent)"></div>
        <div id="ar-fill${i}" style="position:absolute;left:50%;bottom:0;width:14px;height:0;margin-left:-7px;border-radius:7px;background:var(--accent)"></div>
        <div id="ar-knob${i}" style="position:absolute;left:50%;bottom:0;width:0;height:0">
          <div style="position:absolute;left:-18px;top:-18px;width:36px;height:36px;border-radius:50%;background:var(--accent);border:4px solid var(--lm-card-bg);box-shadow:var(--shadow)"></div>
          <div style="position:absolute;left:26px;top:0;transform:translateY(-50%);white-space:nowrap;display:flex;align-items:baseline;gap:4px"><span style="flex:none;white-space:nowrap;font-size:${priceF}px;font-weight:700;line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--ink)">${esc(s.price)}</span>${s.per ? `<span style="flex:none;white-space:nowrap;font-size:${Math.round(priceF * .46)}px;font-weight:600;color:var(--muted)">${esc(s.per)}</span>` : ''}</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:${gapIt}px;margin-top:${sp}px">${itemsHTML(its[i], itF, { ok: true })}</div></div>`;
    inner = `${head}${tier(A, 0)}${tier(B, 1)}${ver}`;
    js += landIn('#ar-s0', 0.4, { y: 40, tilt: 10 }) + landIn('#ar-s1', 0.52, { y: 40, tilt: 10 }) +
      `tl.from('.ar-track',{opacity:0,scaleY:.6,transformOrigin:'50% 100%',duration:.5,ease:'power3.out',stagger:.1},1.0);` +
      [0, 1].map(i => `tl.fromTo('#ar-fill${i}',{height:'0%'},{height:'${Math.round(lv[i] * 100)}%',duration:1.15,ease:'power3.out'},${(1.15 + i * .15).toFixed(2)});tl.fromTo('#ar-knob${i}',{bottom:'0%'},{bottom:'${Math.round(lv[i] * 100)}%',duration:1.15,ease:'power3.out'},${(1.15 + i * .15).toFixed(2)});`).join('') +
      [0, 1].map(i => `tl.from('#ar-s${i} .ar-it',{opacity:0,y:14,duration:.4,ease:'power3.out',stagger:.2},${(2.3 + i * .1).toFixed(2)});`).join('') +
      ringJS(`ar-w${win}`, 3.3) + verJS(3.8);
  }
  // 自己排好版：无口播窗时直接落在安全区内容框（不交给自动居中缩放）
  const stage = L.mode === 'none'
    ? `<div id="ar-stage" style="position:absolute;left:${L.box.x}px;top:${L.box.y}px;width:${W}px;height:${H}px">${inner}</div>`
    : `<div style="position:relative;width:${W}px;height:${H}px">${inner}</div>`;
  return wrap(ctx, L, stage, css, js, o.duration || 6.8, { noAutocentre: true });
}
