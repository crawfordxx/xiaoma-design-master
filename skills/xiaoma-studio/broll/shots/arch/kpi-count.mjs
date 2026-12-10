// 大数字计数：1–6 个 KPI 数字滚动到位。变体：strip（一行卡）、wall（满墙大字）、trio（三连）、hero（单个主数字 + 规格签）、float（卡片浮在口播旁）
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, icon, lmIcon } from './_layout.mjs';

export function build(ctx, o) {
  const L = layout(ctx, o);
  const d = o.data || {};
  const kpis = (Array.isArray(d.kpis) && d.kpis.length ? d.kpis : [{ value: '128', unit: '%', label: '达标率', note: '示例' }]).slice(0, 6);
  const style = o.style || 'strip';
  const n = kpis.length;
  const { w: W, h: H } = L.box, P = L.P;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }, { size: style === 'wall' ? (P ? 60 : 72) : undefined }) : '';
  const headH = (d.title || d.kicker) ? (P ? 150 : 170) : 0;
  const gap = P ? 16 : 20;
  let inner = '', css = '', js = headerJS(0.1);
  const bigFont = style === 'wall' ? (P ? 120 : Math.min(150, Math.floor(L.box.w / (Math.min(n, 4) * 2.2)))) : style === 'hero' ? (P ? 190 : 260) : style === 'trio' ? (P ? 110 : 150) : (P ? 76 : 96);
  const unitFont = Math.round(bigFont * 0.42), labelFont = P ? 28 : 30, noteFont = P ? 22 : 24;

  if (style === 'strip' || style === 'wall' || style === 'trio') {
    const cols = P ? 2 : Math.min(n, 4);
    const cw = (W - gap * (cols - 1)) / cols, ch = (H - headH - gap * (Math.ceil(n / cols) - 1)) / Math.ceil(n / cols);
    inner = `${head}<div class="ar-grid" id="ar-grid" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${H - headH}px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:${gap}px">` +
      kpis.map((k, i) => `<div class="${style === 'wall' ? 'ar-wall' : 'ar-card'} ar-kpi" id="ar-k${i}" style="opacity:0;padding:${P ? 22 : 28}px ${P ? 24 : 32}px;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;${style === 'wall' ? '' : ''}">
        <div class="ar-num" style="font-size:${bigFont}px;color:${i === (o.highlight ?? -1) ? 'var(--lm-card-acc)' : 'var(--ink)'};display:flex;align-items:baseline;gap:6px"><span id="ar-n${i}">${esc(k.value)}</span>${k.unit ? `<span style="font-size:${unitFont}px;font-weight:600;color:var(--muted)">${esc(k.unit)}</span>` : ''}</div>
        ${k.label ? `<div style="font-size:${labelFont}px;font-weight:700;color:var(--ink)">${esc(k.label)}</div>` : ''}
        ${k.note ? `<div style="font-size:${noteFont}px;color:var(--muted)">${esc(k.note)}</div>` : ''}
        ${k.icon ? `<div style="position:absolute;left:${P ? 20 : 28}px;top:${P ? 18 : 24}px;color:var(--muted)">${icon(k.icon, P ? 30 : 34, 2.1)}</div>` : ''}
      </div>`).join('') + `</div>${d.footnote ? `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:-4px;opacity:0">${esc(d.footnote)}</div>` : ''}`;
    css = baseCSS(o) + `.ar-kpi{position:relative;overflow:hidden;}.ar-wall{background:transparent;border:0;box-shadow:none;}${style === 'wall' ? `.ar-wall .ar-num{color:var(--canvas-ink)}${(o.highlight ?? -1) >= 0 ? `.ar-wall:nth-child(${(o.highlight ?? 0) + 1}) .ar-num{color:var(--lm-canvas-acc)}` : ''}` : ''}`;
    js += kpis.map((k, i) => `tl.fromTo('#ar-k${i}',{opacity:0,y:${P ? 24 : 34},scale:.96},{opacity:1,y:0,scale:1,duration:.6,ease:'expo.out'},${(0.3 + i * 0.12).toFixed(2)});` + countUp(`ar-n${i}`, k.value, 0.45 + i * 0.12, { digits: k.digits || 0 })).join('\n');
    if (d.footnote) js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},1.6);`;
  } else if (style === 'hero') {
    const k = kpis[0];
    const tags = (d.tags || []).slice(0, 4);
    inner = `${head}<div id="ar-hero" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${H - headH - (tags.length ? 90 : 0)}px;display:flex;flex-direction:column;justify-content:center;opacity:0">
      <div class="ar-num" style="font-size:${bigFont}px;color:var(--canvas-ink);display:flex;align-items:baseline;gap:${P ? 10 : 18}px;letter-spacing:-.04em"><span id="ar-n0">${esc(k.value)}</span>${k.unit ? `<span style="font-size:${unitFont}px;font-weight:600;color:var(--lm-canvas-acc)">${esc(k.unit)}</span>` : ''}</div>
      ${k.label ? `<div style="margin-top:18px;font-size:${P ? 40 : 48}px;font-weight:700;color:var(--canvas-ink)">${esc(k.label)}</div>` : ''}
      ${k.note ? `<div class="ar-foot" style="margin-top:12px;font-size:${P ? 28 : 32}px">${esc(k.note)}</div>` : ''}
      </div>
      ${tags.length ? `<div id="ar-tags" style="position:absolute;left:0;bottom:0;display:flex;gap:14px;flex-wrap:wrap">${tags.map((t, i) => `<span class="lm-pill ar-tag${i}" style="opacity:0;transform:scale(.6);height:${P ? 56 : 60}px;font-size:${P ? 26 : 28}px">${esc(t)}</span>`).join('')}</div>` : ''}`;
    css = baseCSS(o);
    js += `tl.fromTo('#ar-hero',{opacity:0,y:30},{opacity:1,y:0,duration:.7,ease:'expo.out'},0.25);` + countUp('ar-n0', k.value, 0.4, { dur: 1.4, digits: k.digits || 0 }) + tags.map((t, i) => `tl.to('.ar-tag${i}',{opacity:1,scale:1,duration:.42,ease:'back.out(2.2)'},${(1.5 + i * 0.16).toFixed(2)});`).join('\n');
  } else { // float：口播旁浮卡
    const k = kpis.slice(0, 3);
    inner = `${head}<div id="ar-float" style="position:absolute;left:0;top:${headH}px;width:${W}px;display:flex;flex-direction:column;gap:${gap}px">` +
      k.map((kk, i) => `<div class="ar-panel ar-kpi" id="ar-k${i}" style="opacity:0;padding:${P ? 20 : 26}px ${P ? 26 : 34}px;display:flex;align-items:baseline;gap:18px;flex-wrap:wrap">
        <div class="ar-num" style="font-size:${i === 0 ? bigFont : Math.round(bigFont * .6)}px;color:${i === 0 ? 'var(--lm-card-acc)' : 'var(--ink)'}"><span id="ar-n${i}">${esc(kk.value)}</span>${kk.unit ? `<span style="font-size:${unitFont}px;color:var(--muted)">${esc(kk.unit)}</span>` : ''}</div>
        <div style="font-size:${labelFont}px;font-weight:700;color:var(--ink)">${esc(kk.label || '')}</div>${kk.note ? `<div class="ar-foot" style="width:100%">${esc(kk.note)}</div>` : ''}</div>`).join('') + `</div>`;
    css = baseCSS(o);
    js += k.map((kk, i) => `tl.fromTo('#ar-k${i}',{opacity:0,x:${P ? 0 : 40},y:${P ? 24 : 0}},{opacity:1,x:0,y:0,duration:.6,ease:'expo.out'},${(0.3 + i * 0.18).toFixed(2)});` + countUp(`ar-n${i}`, kk.value, 0.45 + i * 0.18, { digits: kk.digits || 0 })).join('\n');
  }
  return wrap(ctx, L, inner, css, js, o.duration || 6.4);
}
