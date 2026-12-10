// 时间线：track | roadmap | vertical
import { layout, wrap, header, headerJS, baseCSS, esc, icon, popIn, landIn, resolveIn } from './_layout.mjs';

const FALLBACK = [{ time: '1月', title: '方向确定', note: '立项' }, { time: '2月', title: '首版上线', note: 'MVP' }, { time: '3月', title: '用户破千', note: '首条曲线' }, { time: '4月', title: '流程跑通', note: '交付周期减半' }, { time: '5月', title: '稳定更新', note: '每周一更' }];

export function build(ctx, o) {
  const L = layout(ctx, o), d = o.data || {}, P = L.P;
  const style = o.style || 'track';
  const ms = (Array.isArray(d.milestones) && d.milestones.length ? d.milestones : FALLBACK).slice(0, 7);
  const n = ms.length, hi = o.highlight ?? n - 1;
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0;
  const footH = d.footnote ? 50 : 0, ch = H - headH - footH;
  let inner = `${head}`, css = baseCSS(o), js = headerJS(0.1);
  const at = i => (0.4 + i * 0.4).toFixed(2);
  const r = P ? 20 : 22;

  if (style === 'track') {
    const y = P ? ch * 0.42 : ch * 0.5, x0 = P ? 60 : 90, x1 = W - (P ? 60 : 90);
    const texts = ms.map((m, i) => { const x = x0 + (x1 - x0) * (i / (n - 1 || 1)); const up = i % 2 === 0; const ty = up ? y - (P ? 120 : 170) : y + (P ? 70 : 80); return `
        <g id="ar-g${i}" style="opacity:0"><text x="${x}" y="${ty}" text-anchor="middle" font-size="${P ? 38 : 48}" font-weight="800" fill="${i === hi ? 'var(--canvas-ink)' : 'var(--lm-canvas-acc)'}" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif">${esc(m.time)}</text>
        <text x="${x}" y="${ty + (P ? 42 : 50)}" text-anchor="middle" font-size="${P ? 26 : 30}" font-weight="700" fill="var(--canvas-ink)" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif">${esc(m.title)}</text>
        ${m.note && !P ? `<text x="${x}" y="${ty + 92}" text-anchor="middle" font-size="24" fill="var(--muted)" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif">${esc(m.note)}</text>` : ''}</g>`; }).join('');
    const dots = ms.map((m, i) => { const x = x0 + (x1 - x0) * (i / (n - 1 || 1)); return `<circle class="ar-dot" id="ar-d${i}" cx="${x}" cy="${y}" r="${r}" fill="${i === hi ? 'var(--accent)' : 'var(--surface)'}" stroke="${i <= hi ? 'var(--accent)' : 'var(--rule)'}" stroke-width="6" style="opacity:0;transform-origin:${x}px ${y}px"/>`; }).join('');
    inner += `<div id="ar-tl" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px">
      <svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${ch}"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="var(--rule)" stroke-width="6" stroke-linecap="round"/><line id="ar-prog" x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>${dots}${texts}</svg></div>`;
    js += ms.map((m, i) => `tl.to('#ar-d${i}',{opacity:1,duration:.3},${at(i)});tl.fromTo('#ar-d${i}',{scale:0},{scale:${i === hi ? 1.25 : 1},duration:.4,ease:'back.out(2.4)'},${at(i)});tl.fromTo('#ar-g${i}',{opacity:0,y:10},{opacity:1,y:0,duration:.4},${(+at(i) + 0.12).toFixed(2)});`).join('\n') + `tl.fromTo('#ar-prog',{strokeDashoffset:1},{strokeDashoffset:${1 - hi / (n - 1 || 1)},duration:${(hi * 0.4 + 0.3).toFixed(2)},ease:'power2.out'},0.5);`;
  } else if (style === 'roadmap') {
    const rh = (ch - (n - 1) * 14) / n;
    inner += `<div id="ar-rm" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px;display:flex;flex-direction:column;gap:14px">` +
      ms.map((m, i) => { const unlocked = i <= hi, isCur = i === hi; return `<div class="${unlocked ? 'ar-card' : 'ar-card'}" id="ar-r${i}" style="height:${rh}px;opacity:0;display:flex;align-items:center;gap:${P ? 16 : 26}px;padding:0 ${P ? 22 : 34}px;${isCur ? 'border:3px solid var(--accent);' : ''}${!unlocked ? 'opacity:.55;' : ''}">
        <div style="width:${P ? 120 : 160}px;flex:none"><div class="ar-num" style="font-size:${P ? 34 : 40}px;color:${isCur ? 'var(--lm-card-acc)' : 'var(--muted)'}">${esc(m.time)}</div></div>
        <div style="flex:1"><div style="font-size:${P ? 28 : 34}px;font-weight:800;color:var(--ink)">${esc(m.title)}</div>${m.note ? `<div class="ar-foot">${esc(m.note)}</div>` : ''}</div>
        <span id="ar-chk${i}" style="width:${P ? 40 : 46}px;height:${P ? 40 : 46}px;border-radius:50%;border:3px solid ${unlocked ? 'var(--pos)' : 'var(--rule)'};background:${unlocked ? 'var(--pos)' : 'transparent'};color:#fff;display:grid;place-items:center;flex:none;opacity:${unlocked ? 0 : 1}">${unlocked ? icon('check', P ? 22 : 26, 3.2) : icon('lock', P ? 20 : 24, 2.2)}</span></div>`; }).join('') + `</div>`;
    js += ms.map((m, i) => landIn(`#ar-r${i}`, at(i) * 0.8, { dur: 0.5, y: 20 }) + (i <= hi ? `tl.to('#ar-chk${i}',{opacity:1,duration:.3},${(+at(i) * 0.8 + 0.3).toFixed(2)});` : '')).join('\n');
  } else { // vertical
    const x = P ? 50 : 80, rh = ch / n;
    inner += `<div id="ar-vt" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px">
      <svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${ch}"><line x1="${x}" y1="${rh * 0.2}" x2="${x}" y2="${ch - rh * 0.2}" stroke="var(--rule)" stroke-width="6" stroke-linecap="round"/><line id="ar-vprog" x1="${x}" y1="${rh * 0.2}" x2="${x}" y2="${ch - rh * 0.2}" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>` +
      ms.map((m, i) => { const y = rh * i + rh / 2; return `<circle class="ar-dot" id="ar-d${i}" cx="${x}" cy="${y}" r="${r}" fill="${i === hi ? 'var(--accent)' : 'var(--surface)'}" stroke="${i <= hi ? 'var(--accent)' : 'var(--rule)'}" stroke-width="6" style="opacity:0;transform-origin:${x}px ${y}px"/>
        <div id="ar-g${i}" style="position:absolute;left:${x + 44}px;top:${y - (P ? 46 : 52) / 2}px;right:0;opacity:0;display:flex;gap:${P ? 16 : 26}px;align-items:baseline"><span class="ar-num" style="font-size:${P ? 32 : 38}px;color:${i === hi ? 'var(--lm-canvas-acc)' : 'var(--muted)'};width:${P ? 120 : 160}px;flex:none">${esc(m.time)}</span><span><span style="font-size:${P ? 28 : 34}px;font-weight:800;color:var(--canvas-ink)">${esc(m.title)}</span>${m.note ? `<span class="ar-foot" style="margin-left:12px">${esc(m.note)}</span>` : ''}</span></div>`; }).join('') + `</div>`;
    js += ms.map((m, i) => `tl.to('#ar-d${i}',{opacity:1,duration:.3},${at(i)});tl.fromTo('#ar-d${i}',{scale:0},{scale:1,duration:.4,ease:'back.out(2.4)'},${at(i)});tl.fromTo('#ar-g${i}',{opacity:0,x:16},{opacity:1,x:0,duration:.4},${(+at(i) + 0.12).toFixed(2)});`).join('\n') + `tl.fromTo('#ar-vprog',{strokeDashoffset:1},{strokeDashoffset:${1 - hi / (n - 1 || 1)},duration:${(hi * 0.4 + 0.3).toFixed(2)},ease:'power2.out'},0.5);`;
  }
  if (d.footnote) { inner += `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>`; js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},1.9);`; }
  return wrap(ctx, L, inner, css, js, o.duration || 6.8);
}
