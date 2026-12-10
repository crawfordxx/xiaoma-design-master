// 环图家族：ring | gauge | radar | waffle | segments
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, num, popIn, landIn } from './_layout.mjs';

const DEF = { title: '完播率', value: 68, label: '平均完播', note: '示例数据', segments: [{ label: '教程', value: 42 }, { label: '评测', value: 24 }, { label: 'Vlog', value: 18 }, { label: '切片', value: 16 }], axes: [{ label: '速度', value: 82 }, { label: '质量', value: 64 }, { label: '成本', value: 45 }, { label: '口碑', value: 71 }, { label: '覆盖', value: 58 }] };

export function build(ctx, o) {
  const L = layout(ctx, o), d = { ...DEF, ...(o.data || {}) }, P = L.P;
  const style = o.style || 'ring';
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0, ch = H - headH;
  let inner = `${head}`, css = baseCSS(o), js = headerJS(0.1);
  const R = ['var(--accent-2)', 'var(--accent)', 'var(--pos)', 'var(--warn)', 'var(--lm-t3)'];
  const cx = P ? W / 2 : (style === 'waffle' || style === 'segments' ? W * 0.3 : W / 2), cy = headH + ch * (P ? 0.42 : 0.5);
  const rr = Math.min(P ? 260 : 300, ch * 0.36, W * 0.3);
  const arc = (r, a0, a1) => { const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); const large = (a1 - a0) > Math.PI ? 1 : 0; return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };

  if (style === 'ring' || style === 'gauge') {
    const v = Math.max(0, Math.min(100, num(d.value)));
    const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * v / 100;
    const ring = `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="var(--lm-soft)" stroke-width="${rr * 0.18}"/>
      <path id="ar-arc" d="${style === 'gauge' ? arc(rr, -Math.PI, 0) : arc(rr, a0, a0 + Math.PI * 1.999)}" fill="none" stroke="var(--accent)" stroke-width="${rr * 0.18}" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
    inner += `<div style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px"><svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${ch}">${ring}${style === 'gauge' ? Array.from({ length: 11 }, (_, i) => { const a = -Math.PI + Math.PI * i / 10; const [x0, y0] = [cx + rr * 1.15 * Math.cos(a), cy + rr * 1.15 * Math.sin(a)], [x1, y1] = [cx + rr * 1.25 * Math.cos(a), cy + rr * 1.25 * Math.sin(a)]; return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="var(--muted)" stroke-width="3"/>`; }).join('') : ''}</svg>
      <div style="position:absolute;left:${cx - rr}px;top:${cy - (style === 'gauge' ? rr * 0.9 : rr * 0.5)}px;width:${rr * 2}px;text-align:center;opacity:0" id="ar-center">
        <div class="ar-num" style="font-size:${P ? 110 : 150}px;color:var(--canvas-ink)"><span id="ar-v">0</span><span style="font-size:${P ? 56 : 70}px;color:var(--accent)">%</span></div>
        <div style="font-size:${P ? 30 : 34}px;font-weight:700;color:var(--canvas-ink);margin-top:4px">${esc(d.label || '')}</div>${d.note ? `<div class="ar-foot">${esc(d.note)}</div>` : ''}</div></div>`;
    js += `tl.fromTo('#ar-arc',{strokeDashoffset:1},{strokeDashoffset:${1 - v / 100},duration:1.5,ease:'power3.out'},0.4);tl.fromTo('#ar-center',{opacity:0,y:16},{opacity:1,y:0,duration:.5},0.5);` + countUp('ar-v', v, 0.5, { dur: 1.4 });
  } else if (style === 'radar') {
    const axes = (d.axes || DEF.axes).slice(0, 6), n = axes.length;
    const pt = (i, k) => { const a = -Math.PI / 2 + Math.PI * 2 * i / n; return [cx + rr * k * Math.cos(a), cy + rr * k * Math.sin(a)]; };
    const poly = axes.map((ax, i) => pt(i, Math.max(0.05, num(ax.value) / 100)).map(x => x.toFixed(1)).join(',')).join(' ');
    inner += `<div style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px"><svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${ch}">
      ${[.33, .66, 1].map(k => `<polygon points="${axes.map((_, i) => pt(i, k).map(x => x.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--rule)" stroke-width="2"/>`).join('')}
      ${axes.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--rule)" stroke-width="2"/>`; }).join('')}
      <polygon id="ar-poly" points="${poly}" fill="color-mix(in srgb,var(--accent) 28%,transparent)" stroke="var(--accent)" stroke-width="5" stroke-linejoin="round" style="opacity:0;transform-origin:${cx}px ${cy}px"/>
      ${axes.map((ax, i) => { const [x, y] = pt(i, 1.22); return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${P ? 24 : 28}" font-weight="700" fill="var(--canvas-ink)" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" id="ar-ax${i}" style="opacity:0">${esc(ax.label)}<tspan fill="var(--muted)" font-size="${P ? 20 : 22}"> ${num(ax.value)}</tspan></text>`; }).join('')}
    </svg></div>`;
    const weakest = axes.reduce((m, ax, i) => num(ax.value) < num(axes[m].value) ? i : m, 0);
    js += `tl.fromTo('#ar-poly',{opacity:0,scale:.2},{opacity:1,scale:1,duration:.9,ease:'expo.out'},0.4);` + axes.map((_, i) => `tl.to('#ar-ax${i}',{opacity:1,duration:.3},${(0.5 + i * 0.12).toFixed(2)});`).join('') + `tl.fromTo('#ar-ax${weakest}',{scale:1},{scale:1.15,duration:.3,yoyo:true,repeat:1,transformOrigin:'center'},1.8);tl.set('#ar-ax${weakest}',{fill:'var(--neg)'},1.8);`;
  } else if (style === 'waffle') {
    const segs = (d.segments || DEF.segments).slice(0, 5), total = segs.reduce((a, s) => a + num(s.value), 0) || 100;
    const cols = P ? 10 : 20, rows = P ? 10 : 10, cell = Math.min((W - (P ? 0 : 420)) / cols, (ch - 40) / rows) - 6;
    let idx = 0; const cells = [];
    segs.forEach((s, k) => { const count = Math.round(num(s.value) / total * cols * rows); for (let j = 0; j < count && idx < cols * rows; j++, idx++) cells.push(`<rect class="ar-wf" id="ar-w${idx}" x="${(idx % cols) * (cell + 6)}" y="${Math.floor(idx / cols) * (cell + 6)}" width="${cell}" height="${cell}" rx="6" fill="${R[k % 5]}" style="opacity:0"/>`); });
    inner += `<div style="position:absolute;left:0;top:${headH + 20}px;width:${cols * (cell + 6)}px"><svg style="overflow:visible" viewBox="0 0 ${cols * (cell + 6)} ${rows * (cell + 6)}" width="${cols * (cell + 6)}" height="${rows * (cell + 6)}">${cells.join('')}</svg></div>
      <div style="position:absolute;${P ? 'left:0;bottom:20px;width:' + W + 'px;display:flex;flex-wrap:wrap;gap:12px' : `left:${cols * (cell + 6) + 60}px;top:${headH + 40}px;width:${W - cols * (cell + 6) - 60}px;display:flex;flex-direction:column;gap:18px`}">${segs.map((s, k) => `<div id="ar-lg${k}" style="opacity:0;display:flex;align-items:center;gap:14px"><i style="width:22px;height:22px;border-radius:6px;background:${R[k % 5]};display:inline-block;flex:none"></i><span style="font-size:${P ? 26 : 30}px;font-weight:700;color:var(--ink)">${esc(s.label)}</span><span class="ar-num" style="font-size:${P ? 30 : 34}px;color:var(--lm-card-acc);margin-left:auto"><span id="ar-p${k}">0</span>%</span></div>`).join('')}</div>`;
    js += `tl.to('.ar-wf',{opacity:1,duration:.12,stagger:.012},0.3);` + segs.map((s, k) => `tl.to('#ar-lg${k}',{opacity:1,duration:.3},${(0.4 + k * 0.2).toFixed(2)});` + countUp(`ar-p${k}`, Math.round(num(s.value) / total * 100), 0.5 + k * 0.2)).join('');
  } else { // segments
    const segs = (d.segments || DEF.segments).slice(0, 6), total = segs.reduce((a, s) => a + num(s.value), 0) || 100;
    let a = -Math.PI / 2; const gap = 0.04;
    const paths = segs.map((s, k) => { const sw = Math.PI * 2 * num(s.value) / total; const p = arc(rr, a + gap / 2, a + sw - gap / 2); a += sw; return `<path class="ar-seg" id="ar-s${k}" d="${p}" fill="none" stroke="${R[k % 5]}" stroke-width="${rr * 0.22}" stroke-linecap="butt" style="opacity:0;transform-origin:${cx}px ${cy}px"/>`; });
    const bigIdx = segs.reduce((m, s, i) => num(s.value) > num(segs[m].value) ? i : m, 0);
    inner += `<div style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px"><svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${ch}"><circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="var(--lm-soft)" stroke-width="${rr * 0.22}"/>${paths.join('')}
      <text x="${cx}" y="${cy + rr * 0.15}" text-anchor="middle" font-size="${P ? 90 : 120}" font-weight="800" fill="var(--canvas-ink)" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" id="ar-v" style="opacity:0">0</text></svg>
      <div style="position:absolute;${P ? 'left:0;bottom:10px;width:' + W : `left:${cx + rr + 60}px;top:${cy - segs.length * 40}px;width:${W - cx - rr - 80}`}px;display:flex;flex-direction:column;gap:${P ? 10 : 14}px">${segs.map((s, k) => `<div class="${k === bigIdx ? 'ar-card' : ''}" id="ar-row${k}" style="opacity:0;padding:${k === bigIdx ? '12px 18px' : '4px 0'};display:flex;align-items:center;gap:14px;${k === bigIdx ? 'border:2px solid var(--accent)' : ''}"><i style="width:18px;height:18px;border-radius:5px;background:${R[k % 5]};display:inline-block;flex:none"></i><span style="font-size:${P ? 26 : 30}px;font-weight:700;color:${k === bigIdx ? 'var(--ink)' : 'var(--muted)'}">${esc(s.label)}</span><span class="ar-num" style="font-size:${P ? 28 : 32}px;color:var(--ink);margin-left:auto"><span id="ar-p${k}">0</span>%</span></div>`).join('')}</div></div>`;
    js += segs.map((s, k) => `tl.to('#ar-s${k}',{opacity:1,duration:.35},${(0.3 + k * 0.2).toFixed(2)});` + (k === bigIdx ? `tl.to('#ar-s${k}',{strokeWidth:${rr * 0.3},duration:.4,ease:'back.out(2)'},${(0.5 + segs.length * 0.2).toFixed(2)});` : '')).join('') +
      `tl.to('#ar-v',{opacity:1,duration:.3},0.4);` + countUp('ar-v', num(d.value) || total, 0.4, { dur: 1.3 }) + segs.map((s, k) => landIn(`#ar-row${k}`, 0.5 + k * 0.18, { dur: 0.4, y: 12 }) + countUp(`ar-p${k}`, Math.round(num(s.value) / total * 100), 0.6 + k * 0.18)).join('');
  }
  return wrap(ctx, L, inner, css, js, o.duration || 6.8);
}
