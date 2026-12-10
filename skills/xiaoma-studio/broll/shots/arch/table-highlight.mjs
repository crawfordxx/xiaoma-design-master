// 表格高亮：行依次落入，高亮行 / 列、浮卡数字、扫描线、状态标签
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, popIn, landIn } from './_layout.mjs';

const DEF = { title: '季度指标', header: ['指标', 'Q1', 'Q2', 'Q3'], rows: [['营收', '120', '186', '242'], ['利润', '18', '31', '58'], ['客户', '1.2万', '2.4万', '4.1万']], footnote: '示例数据' };
const statusColor = s => /否|失败|未|停|掉|降/.test(s) ? 'var(--neg)' : /待|可能|部分|观察/.test(s) ? 'var(--warn)' : /是|通过|完成|已|升|涨/.test(s) ? 'var(--pos)' : null;

export function build(ctx, o) {
  const L = layout(ctx, o), d = { ...DEF, ...(o.data || {}) }, P = L.P;
  const header_ = (d.header || []).slice(0, 6), rows = (Array.isArray(d.rows) && d.rows.length ? d.rows : DEF.rows).slice(0, 8).map(r => r.slice(0, header_.length || r.length));
  const cols = Math.max(header_.length, ...rows.map(r => r.length)), n = rows.length;
  const hiR = o.highlightRow ?? -1, hiC = o.highlightCol ?? -1;
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0, footH = d.footnote ? 50 : 0, ch = H - headH - footH;
  const gap = P ? 10 : 14, hh = P ? 56 : 64, rh = Math.min(P ? 96 : 120, (ch - hh - gap * (n)) / n);
  const cw = (W - gap * (cols - 1)) / cols;
  const statusCol = o.statusCol ?? rows[0]?.findIndex(c => statusColor(String(c))) ?? -1;
  let inner = `${head}<div style="position:absolute;left:0;top:${headH}px;width:${W}px;display:flex;flex-direction:column;gap:${gap}px">`;
  inner += `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:${gap}px">${header_.map((h, c) => `<div class="ar-foot" style="height:${hh}px;display:flex;align-items:center;justify-content:${c === 0 ? 'flex-start' : 'flex-end'};font-weight:700;font-size:${P ? 24 : 26}px;border-bottom:2px solid var(--rule)">${esc(h)}</div>`).join('')}</div>`;
  rows.forEach((r, i) => {
    const isHi = i === hiR;
    inner += `<div class="ar-row" id="ar-r${i}" style="position:relative;display:grid;grid-template-columns:repeat(${cols},1fr);gap:${gap}px;opacity:0">
      <i class="ar-hl" id="ar-hl${i}" style="position:absolute;inset:-4px -10px;border-radius:14px;background:var(--lm-soft);opacity:0"></i>
      ${r.map((c, k) => { const isC = k === hiC, st = k === statusCol ? statusColor(String(c)) : null; return `<div style="position:relative;height:${rh}px;display:flex;align-items:center;${k === 0 ? 'justify-content:flex-start' : 'justify-content:flex-end'};padding:0 ${P ? 14 : 20}px;font-size:${k === 0 ? (P ? 26 : 30) : (P ? 30 : 36)}px;font-weight:${k === 0 ? 700 : 650};color:${isC || isHi ? 'var(--ink)' : 'var(--muted)'};${isC ? 'background:color-mix(in srgb,var(--accent) 14%,transparent);border-radius:12px;' : ''}" class="${k === 0 ? '' : 'ar-num'}">${st ? `<span class="ar-status" style="display:inline-flex;align-items:center;height:${P ? 40 : 44}px;padding:0 16px;border-radius:999px;border:2px solid ${st};color:${st};font-size:${P ? 22 : 24}px;font-weight:800">${esc(c)}</span>` : esc(c)}</div>`; }).join('')}</div>`;
  });
  inner += `</div>${d.footnote ? `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>` : ''}`;
  if (o.floatCard) inner += `<div class="ar-card" id="ar-float" style="position:absolute;right:0;top:${headH + hh + gap + n * (rh + gap) + 4}px;opacity:0;padding:${P ? 16 : 20}px ${P ? 22 : 28}px;display:flex;flex-direction:column;gap:2px;border:3px solid var(--accent);min-width:${P ? 180 : 220}px;z-index:5">
      <div class="ar-num" style="font-size:${P ? 52 : 64}px;color:var(--lm-card-acc)"><span id="ar-fv">0</span><span style="font-size:${P ? 26 : 30}px;color:var(--muted)">${esc(o.floatCard.unit || '')}</span></div><div class="ar-foot">${esc(o.floatCard.label || '')}</div></div>`;
  if (o.scan) inner += `<div id="ar-scan" style="position:absolute;left:-10px;right:-10px;top:${headH + hh + gap}px;height:${rh + 8}px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--accent) 22%,transparent),transparent);border-top:2px solid var(--accent);border-bottom:2px solid var(--accent);opacity:0;z-index:3"></div>`;
  let css = baseCSS(o), js = headerJS(0.1);
  js += rows.map((_, i) => landIn(`#ar-r${i}`, 0.3 + i * 0.18, { dur: 0.45, y: 18 })).join('');
  if (hiR >= 0) js += `tl.to('#ar-hl${hiR}',{opacity:1,duration:.5},${(0.4 + hiR * 0.18).toFixed(2)});`;
  if (hiC >= 0) js += `tl.fromTo('#ar-hlc',{opacity:0},{opacity:1,duration:.4},1.2);`;
  if (o.scan) js += `tl.fromTo('#ar-scan',{opacity:0,y:0},{opacity:1,duration:.2},0.5);tl.to('#ar-scan',{y:${Math.max(0, hiR) * (rh + gap)},duration:${Math.max(.4, hiR * 0.4)},ease:'power2.inOut'},0.7);tl.to('#ar-scan',{opacity:0,duration:.3},${(1.1 + hiR * 0.4).toFixed(2)});`;
  if (o.floatCard) js += popIn('#ar-float', 1.4, { from: 0.6 }) + countUp('ar-fv', o.floatCard.value, 1.5, { dur: 1 });
  if (d.footnote) js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},1.9);`;
  return wrap(ctx, L, inner, css, js, o.duration || 6.6);
}
