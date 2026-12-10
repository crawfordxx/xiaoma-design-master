// 节点流：converge | fanout | hub | pyramid | layers | arrows | funnel
import { layout, wrap, header, headerJS, baseCSS, esc, icon, popIn, landIn } from './_layout.mjs';

const DEF = { title: '', inputs: ['口播素材', '屏幕录制', '图文截图'], outputs: ['长视频', '短视频', '播客', '图文'], center: { label: '一套流程', note: '从素材到成品' }, tiers: [{ label: '应用层', note: '面向用户' }, { label: '能力层', note: '模型与工具' }, { label: '数据层', note: '素材与知识'}] };

export function build(ctx, o) {
  const L = layout(ctx, o), d = { ...DEF, ...(o.data || {}) }, P = L.P;
  const style = o.style || 'converge';
  const ins = (Array.isArray(d.inputs) && d.inputs.length ? d.inputs : DEF.inputs).map(v => typeof v === 'string' ? { label: v } : v).slice(0, 5);
  const outs = (Array.isArray(d.outputs) && d.outputs.length ? d.outputs : DEF.outputs).map(v => typeof v === 'string' ? { label: v } : v).slice(0, 5);
  const tiers = (Array.isArray(d.tiers) && d.tiers.length ? d.tiers : DEF.tiers).slice(0, 5);
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0, ch = H - headH;
  let inner = `${head}`, css = baseCSS(o), js = headerJS(0.1);
  const at = i => (0.3 + i * 0.22).toFixed(2);
  const card = (id, x, y, w, h, label, note, kind) => `<div class="ar-card ar-nc" id="${id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;padding:${P ? 14 : 18}px ${P ? 16 : 22}px;display:flex;flex-direction:column;justify-content:center;gap:4px;${kind === 'center' ? 'border:3px solid var(--accent);' : ''}">
    <div style="font-size:${P ? 26 : 30}px;font-weight:800;color:${kind === 'center' ? 'var(--lm-card-acc)' : 'var(--ink)'};line-height:1.15;text-align:center">${esc(label)}</div>${note ? `<div class="ar-foot" style="text-align:center">${esc(note)}</div>` : ''}</div>`;
  const path = (id, x1, y1, x2, y2, bend = 0.5, straight = false) => { const cx = x1 + (x2 - x1) * bend, cy = y1 + (y2 - y1) * (1 - bend); const d = straight ? `M${x1} ${y1} L${x2} ${y2}` : `M${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`; return `<path id="${id}" d="${d}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`; };
  const paths = [];
  let cards = '';

  if (style === 'converge' || style === 'fanout' || style === 'hub') {
    const cw = P ? W : Math.min(360, W * 0.26), chh = P ? Math.min(120, ch / Math.max(ins.length, outs.length, 1) - 16) : Math.min(130, ch / Math.max(ins.length, outs.length, 1) - 16);
    const centerW = P ? W * 0.8 : 380, centerH = P ? 130 : 170;
    const cy = headH + ch / 2;
    const colX = { in: P ? 0 : 0, center: P ? (W - centerW) / 2 : (W - centerW) / 2, out: P ? 0 : W - cw };
    const rowY = (i, n) => headH + (ch - n * chh - (n - 1) * 14) / 2 + i * (chh + 14);
    if (P) { // 竖屏：上入下出
      ins.forEach((v, i) => { const y = rowY(i, ins.length); cards += card(`ar-i${i}`, 0, y, cw, chh, v.label, v.note); paths.push(path(`ar-p${i}`, W / 2, y + chh, W / 2, cy - centerH / 2)); });
      outs.forEach((v, i) => { const y = cy + centerH / 2 + 30 + i * (chh + 14); cards += card(`ar-o${i}`, 0, y, cw, chh, v.label, v.note); paths.push(path(`ar-q${i}`, W / 2, cy + centerH / 2, W / 2, y)); });
      const cyP = ins.length * (chh + 14) + 30; cards += card('ar-c', colX.center, headH + (ins.length ? cyP - centerH / 2 - 14 : ch / 2 - centerH / 2), centerW, centerH, d.center.label, d.center.note, 'center');
    } else {
      ins.forEach((v, i) => { const y = rowY(i, ins.length); cards += card(`ar-i${i}`, colX.in, y, cw, chh, v.label, v.note); paths.push(path(`ar-p${i}`, cw, y + chh / 2, colX.center, cy, i % 2 ? .3 : .7)); });
      outs.forEach((v, i) => { const y = rowY(i, outs.length); cards += card(`ar-o${i}`, colX.out, y, cw, chh, v.label, v.note); paths.push(path(`ar-q${i}`, colX.center + centerW, cy, colX.out, y + chh / 2, i % 2 ? .7 : .3)); });
      cards += card('ar-c', colX.center, cy - centerH / 2, centerW, centerH, d.center.label, d.center.note, 'center');
    }
    js += `tl.fromTo('#ar-c',{opacity:0,scale:.85},{opacity:1,scale:1,duration:.6,ease:'expo.out'},0.25);`;
    ins.forEach((v, i) => { js += landIn(`#ar-i${i}`, at(i), { dur: 0.5, y: 20 }) + `tl.fromTo('#ar-p${i}',{strokeDashoffset:1},{strokeDashoffset:0,duration:.5,ease:'power2.out'},${(+at(i) + 0.3).toFixed(2)});`; });
    outs.forEach((v, i) => { const t = +(0.3 + ins.length * 0.22 + 0.4 + i * 0.22).toFixed(2); js += `tl.fromTo('#ar-q${i}',{strokeDashoffset:1},{strokeDashoffset:0,duration:.5,ease:'power2.out'},${t});` + landIn(`#ar-o${i}`, t + 0.3, { dur: 0.5, y: 20 }); });
  } else if (style === 'pyramid' || style === 'layers') {
    const n = tiers.length, rh = Math.min(P ? 120 : 150, (ch - (n - 1) * 12) / n), gap = 12;
    tiers.forEach((t, i) => {
      const row = style === 'pyramid' ? n - 1 - i : i;   // pyramid: 第一层在顶
      const y = headH + (ch - n * rh - (n - 1) * gap) / 2 + row * (rh + gap);
      const inset = style === 'pyramid' ? (i / Math.max(1, n - 1)) * (P ? 120 : 260) : 0;
      const w = P ? W - inset : W * 0.52 - inset / 2, x = P ? inset / 2 : 0;
      const isCur = i === (o.highlight ?? 0);
      cards += `<div class="ar-card" id="ar-t${i}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${rh}px;opacity:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;${style === 'pyramid' ? `clip-path:polygon(${inset / 2}px 0,100% 0,calc(100% - ${inset / 2}px) 100%,0 100%);border:0;` : ''}${isCur ? 'background:var(--accent);color:var(--accent-ink);' : 'background:var(--lm-soft);'}">
        <div style="font-size:${P ? 28 : 34}px;font-weight:800;${isCur ? 'color:var(--accent-ink)' : 'color:var(--ink)'}">${esc(t.label)}</div>${t.note ? `<div class="ar-foot" style="${isCur ? 'color:var(--accent-ink);opacity:.85' : ''}">${esc(t.note)}</div>` : ''}</div>`;
      if (!P) cards += `<div class="ar-foot" id="ar-tn${i}" style="position:absolute;left:${W * 0.56}px;top:${y + rh / 2 - 16}px;opacity:0">${esc(t.note || '')}</div>`;
      js += landIn(`#ar-t${i}`, at(i) * 0.9, { dur: 0.5, y: 24 }) + (!P ? `tl.fromTo('#ar-tn${i}',{opacity:0,x:12},{opacity:1,x:0,duration:.4},${(+at(i) * 0.9 + 0.25).toFixed(2)});` : '');
    });
    js += `tl.to('#ar-t${o.highlight ?? 0}',{scale:1.03,duration:.3,yoyo:true,repeat:1},${(+at(n - 1) * 0.9 + 0.6).toFixed(2)});`;
  } else if (style === 'arrows') {
    const cw = P ? W : 360, chh = P ? 110 : 130, top = headH + 10;
    const n = outs.length;
    cards += card('ar-c', P ? (W - cw) / 2 : (W - cw) / 2, top, cw, chh, d.center.label, d.center.note, 'center');
    outs.forEach((v, i) => { const y = P ? top + chh + 120 + i * (chh + 18) : headH + ch - chh - 10; const x = P ? (W - cw) / 2 : (W / n) * i + (W / n - cw) / 2; cards += card(`ar-o${i}`, x, y, cw, chh, v.label, v.note); paths.push(path(`ar-q${i}`, W / 2, top + chh, x + cw / 2, y, 0.5, true)); });
    js += `tl.fromTo('#ar-c',{opacity:0,scale:.85},{opacity:1,scale:1,duration:.6,ease:'expo.out'},0.25);` + outs.map((v, i) => `tl.fromTo('#ar-q${i}',{strokeDashoffset:1},{strokeDashoffset:0,duration:.55,ease:'power2.out'},${(0.9 + i * 0.2).toFixed(2)});` + landIn(`#ar-o${i}`, 1.2 + i * 0.2, { dur: 0.5, y: 20 })).join('\n');
  } else { // funnel：输入卡缩小掉进梯形漏斗，收成结果
    const cols = P ? 2 : Math.min(ins.length, 4), cw = (W - (cols - 1) * 14) / cols, chh = P ? 96 : 110;
    const fy = headH + (P ? 300 : 180), fh = P ? 360 : 380, topW = P ? W : W * 0.7, botW = P ? 120 : 160;
    const cx = W / 2;
    inner += `<svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${H}"><path id="ar-funnel" d="M${cx - topW / 2} ${fy} H${cx + topW / 2} L${cx + botW / 2} ${fy + fh * .8} V${fy + fh} H${cx - botW / 2} V${fy + fh * .8} Z" fill="color-mix(in srgb,var(--canvas-ink) 6%,transparent)" stroke="color-mix(in srgb,var(--canvas-ink) 28%,transparent)" stroke-width="3" stroke-linejoin="round" style="opacity:0"/></svg>`;
    ins.forEach((v, i) => { const x = cx - (cols * cw + (cols - 1) * 14) / 2 + (i % cols) * (cw + 14), y = headH + Math.floor(i / cols) * (chh + 14); cards += card(`ar-i${i}`, x, y, cw, chh, v.label, v.note); });
    cards += card('ar-c', cx - (P ? 180 : 260), fy + fh + 24, P ? 360 : 520, P ? 110 : 120, d.center.label, d.center.note, 'center');
    js += `tl.fromTo('#ar-funnel',{opacity:0,y:-20},{opacity:1,y:0,duration:.6},0.3);`;
    ins.forEach((v, i) => { const t = 0.4 + i * 0.35; js += landIn(`#ar-i${i}`, t, { dur: 0.4, y: 16 }) + `tl.to('#ar-i${i}',{x:${cx - (cx - (cx - (cols * cw + (cols - 1) * 14) / 2 + (i % cols) * (cw + 14)) - cw / 2)},y:${fy + 40 - (headH + Math.floor(i / cols) * (chh + 14))},scale:.06,opacity:0,duration:.7,ease:'power3.in'},${(t + 0.6).toFixed(2)});`; });
    js += `tl.fromTo('#ar-c',{opacity:0,y:30,scale:.9},{opacity:1,y:0,scale:1,duration:.6,ease:'expo.out'},${(0.4 + ins.length * 0.35 + 0.6).toFixed(2)});`;
  }
  inner = `<div style="position:absolute;inset:0"><svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${H}">${paths.join('')}</svg>${cards}</div>` + inner.replace(head, '');
  // inner 现在是：节点层 + 标题；标题要在最上面：把 head 放到最后
  inner = inner.replace(head, '') + head;
  return wrap(ctx, L, inner, css, js, o.duration || 7);
}
