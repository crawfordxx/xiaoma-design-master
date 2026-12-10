// 折线：line | dual | area | drawdown；threshold 虚线 + 越线打点；callouts 批注；stat 数字
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, num, popIn, landIn } from './_layout.mjs';

const DEF = { title: '月度营收', unit: '万', x: ['1月', '2月', '3月', '4月', '5月', '6月'], series: [{ name: '本期', values: [12, 18, 15, 26, 31, 42] }], stat: { label: '总增长', value: 250, unit: '%' } };

export function build(ctx, o) {
  const L = layout(ctx, o), d = { ...DEF, ...(o.data || {}) }, P = L.P;
  const style = o.style || 'line';
  const xs = (d.x || DEF.x).slice(0, 12), series = (Array.isArray(d.series) && d.series.length ? d.series : DEF.series).slice(0, 3);
  const n = xs.length;
  series.forEach(s => s.values = (s.values || []).slice(0, n));
  const all = series.flatMap(s => s.values.map(num));
  const maxV = Math.max(...all, 1), minV = style === 'drawdown' ? Math.min(...all, 0) * 1.05 : 0;
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0, footH = d.footnote ? 50 : 0, ch = H - headH - footH;
  const padL = P ? 70 : 90, padR = P ? 30 : 40, padB = P ? 80 : 90, padT = P ? 120 : 60;
  const gx = i => padL + (W - padL - padR) * (n === 1 ? 0 : i / (n - 1)), gy = v => headH + padT + (ch - padT - padB) * (1 - (v - minV) / (maxV - minV || 1));
  const colors = ['var(--accent-2)', 'var(--accent)', 'var(--pos)'];
  let inner = `${head}`, css = baseCSS(o), js = headerJS(0.1);
  // 网格 + 轴标签
  const grid = [0, .5, 1].map(k => `<line x1="${padL}" y1="${gy(minV + (maxV - minV) * k)}" x2="${W - padR}" y2="${gy(minV + (maxV - minV) * k)}" stroke="var(--rule)" stroke-width="2" stroke-dasharray="${k === 0 ? '0' : '6 10'}"/>`).join('');
  const xlab = xs.map((x, i) => `<text x="${gx(i)}" y="${headH + ch - padB + 44}" text-anchor="middle" font-size="${P ? 22 : 26}" fill="var(--muted)" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" id="ar-x${i}" style="opacity:0">${esc(x)}</text>`).join('');
  const linePath = vals => vals.map((v, i) => `${i ? 'L' : 'M'}${gx(i).toFixed(1)} ${gy(v).toFixed(1)}`).join(' ');
  const lines = series.map((s, k) => {
    const pts = linePath(s.values);
    const area = `<path id="ar-area${k}" d="${pts} L${gx(n - 1)} ${gy(minV)} L${gx(0)} ${gy(minV)} Z" fill="${colors[k % 3]}" opacity="0" style="mix-blend-mode:normal"/>`;
    return `${(style === 'area' || style === 'drawdown' && k === 0) ? area : ''}<path id="ar-l${k}" d="${pts}" fill="none" stroke="${style === 'drawdown' ? 'var(--neg)' : colors[k % 3]}" stroke-width="${k === 0 ? 7 : 5}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${s.dashed ? '0.03 0.02' : '1'}" stroke-dashoffset="${s.dashed ? 0 : 1}" ${s.dashed ? 'style="opacity:0"' : ''}/>`;
  }).join('');
  const dots = series.map((s, k) => s.values.map((v, i) => `<circle class="ar-dot" id="ar-dot${k}-${i}" cx="${gx(i)}" cy="${gy(v)}" r="${k === 0 ? 11 : 8}" fill="${style === 'drawdown' ? 'var(--neg)' : colors[k % 3]}" stroke="var(--bg)" stroke-width="4" style="opacity:0;transform-origin:${gx(i)}px ${gy(v)}px"/>`).join('')).join('');
  const thr = o.threshold && o.threshold.value !== undefined ? (() => { const y = gy(num(o.threshold.value)); return `<line id="ar-thr" x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--warn)" stroke-width="3" stroke-dasharray="10 10" style="opacity:0"/><text id="ar-thrt" x="${W - padR}" y="${y - 14}" text-anchor="end" font-size="${P ? 22 : 26}" fill="var(--warn)" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" style="opacity:0">${esc(o.threshold.label || '阈值')}</text>`; })() : '';
  const callouts = (d.callouts || []).slice(0, 2).map((c, k) => { const i = Math.min(n - 1, c.i ?? 0); const v = series[0].values[i]; const x = gx(i), y = gy(v); const up = i % 2 === 0; const ty = up ? y - 110 : y + 110; return `<g id="ar-co${k}" style="opacity:0"><line x1="${x}" y1="${y}" x2="${x}" y2="${ty + (up ? 36 : -10)}" stroke="var(--muted)" stroke-width="2"/><rect x="${x - 150}" y="${ty - (up ? 40 : 0)}" width="300" height="${P ? 80 : 86}" rx="14" fill="var(--surface)" stroke="var(--rule)"/><text x="${x}" y="${ty + (up ? 10 : 54)}" text-anchor="middle" font-size="${P ? 26 : 30}" font-weight="700" fill="var(--ink)" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif">${esc(c.label)}</text></g>`; }).join('');
  const stat = d.stat ? `<div class="ar-card" id="ar-stat" style="position:absolute;right:${padR}px;top:${headH + 10}px;opacity:0;padding:${P ? 14 : 18}px ${P ? 20 : 26}px;display:flex;flex-direction:column;gap:2px;min-width:${P ? 160 : 200}px">
      <div class="ar-num" style="font-size:${P ? 44 : 56}px;color:var(--lm-card-acc)"><span id="ar-sv">0</span><span style="font-size:${P ? 24 : 28}px;color:var(--muted)">${esc(d.stat.unit || '')}</span></div><div class="ar-foot">${esc(d.stat.label || '')}</div></div>` : '';
  const legend = series.length > 1 ? `<div id="ar-legend" style="position:absolute;left:${padL}px;top:${headH + 6}px;display:flex;gap:20px;opacity:0">${series.map((s, k) => `<span style="display:inline-flex;align-items:center;gap:8px;font-size:${P ? 22 : 24}px;color:var(--muted)"><i style="width:22px;height:6px;border-radius:3px;background:${colors[k % 3]};display:inline-block"></i>${esc(s.name)}</span>`).join('')}</div>` : '';
  inner += `<div style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px"><svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${ch}">${grid}${xlab}${thr}${lines}${dots}${callouts}</svg>${stat}${legend}</div>`;
  js += xs.map((_, i) => `tl.to('#ar-x${i}',{opacity:1,duration:.25},${(0.2 + i * 0.05).toFixed(2)});`).join('');
  series.forEach((s, k) => {
    const start = 0.35 + k * 0.25;
    js += s.values.map((v, i) => `tl.to('#ar-dot${k}-${i}',{opacity:1,duration:.25},${(start + i / n * 1.4).toFixed(2)});`).join('');
    if (s.dashed) js += `tl.to('#ar-l${k}',{opacity:1,duration:.3},${start});`;
    else js += `tl.fromTo('#ar-l${k}',{strokeDashoffset:1},{strokeDashoffset:0,duration:1.5,ease:'power1.inOut'},${start});`;
    if (style === 'area' || (style === 'drawdown' && k === 0)) js += `tl.to('#ar-area${k}',{opacity:${style === 'drawdown' ? .25 : .18},duration:.8},${(start + 1.2).toFixed(2)});`;
  });
  if (stat) js += landIn('#ar-stat', 1.4, { dur: 0.5, y: 16 }) + countUp('ar-sv', d.stat.value, 1.5, { dur: 1.1 });
  if (series.length > 1) js += `tl.fromTo('#ar-legend',{opacity:0},{opacity:1,duration:.4},0.4);`;
  if (thr) js += `tl.fromTo(['#ar-thr','#ar-thrt'],{opacity:0},{opacity:1,duration:.5},1.6);`;
  (d.callouts || []).slice(0, 2).forEach((c, k) => { js += popIn(`#ar-co${k}`, 1.7 + k * 0.3, { from: 0.7 }); });
  if (d.footnote) { inner += `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>`; js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},2.2);`; }
  return wrap(ctx, L, inner, css, js, o.duration || 7);
}
