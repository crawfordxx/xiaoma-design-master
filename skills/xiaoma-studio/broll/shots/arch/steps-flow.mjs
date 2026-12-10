// 步骤：nodes | cards | chevrons | tabs；orientation h|v
import { layout, wrap, header, headerJS, baseCSS, esc, icon, popIn, landIn } from './_layout.mjs';

const FALLBACK = [{ title: '拆解岗位', note: '明确 3–5 项核心能力', icon: 'search' }, { title: '匹配合适的人', note: '按能力而非资历', icon: 'users' }, { title: '小步试点', note: '两周一个周期', icon: 'zap' }, { title: '复盘再放大', note: '只放大有效的', icon: 'trendingUp' }];

export function build(ctx, o) {
  const L = layout(ctx, o), d = o.data || {}, P = L.P;
  const style = o.style || 'nodes', orient = P ? 'v' : (o.orientation || 'h');
  const steps = (Array.isArray(d.steps) && d.steps.length ? d.steps : FALLBACK).slice(0, 6);
  const n = steps.length, cur = Math.min(n - 1, o.current ?? n - 1);
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0;
  const footH = d.footnote ? 50 : 0, ch = H - headH - footH;
  let inner = `${head}`, css = baseCSS(o), js = headerJS(0.1);
  const at = i => (0.3 + i * 0.32).toFixed(2);
  const nodeSize = P ? 92 : 104;
  const posOf = i => orient === 'h' ? { x: (W / n) * i + W / n / 2, y: ch * 0.36 } : { x: nodeSize / 2 + 10, y: (ch / n) * i + ch / n / 2 };

  if (style === 'nodes' || style === 'tabs') {
    const ps = steps.map((_, i) => posOf(i));
    const paths = ps.slice(1).map((p, i) => { const a = ps[i]; return orient === 'h' ? `<path id="ar-p${i}" d="M${a.x + nodeSize / 2} ${a.y} H${p.x - nodeSize / 2}" />` : `<path id="ar-p${i}" d="M${a.x} ${a.y + nodeSize / 2} V${p.y - nodeSize / 2}" />`; }).join('');
    inner += `<div id="ar-flow" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px">
      <svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 ${W} ${ch}"><g fill="none" stroke="var(--rule)" stroke-width="6" stroke-linecap="round">${paths}</g></svg>` +
      steps.map((s, i) => { const p = posOf(i); const done = i < cur, isCur = i === cur; return `
        <div class="ar-node" id="ar-n${i}" style="position:absolute;left:${p.x - nodeSize / 2}px;top:${p.y - nodeSize / 2}px;width:${nodeSize}px;height:${nodeSize}px;border-radius:50%;background:${done ? 'var(--pos)' : isCur ? 'var(--accent)' : 'var(--surface)'};color:${done || isCur ? 'var(--accent-ink)' : 'var(--ink)'};border:${done || isCur ? '0' : 'var(--border)'};display:grid;place-items:center;font-size:${P ? 36 : 40}px;font-weight:800;box-shadow:${isCur ? '0 0 0 10px color-mix(in srgb,var(--accent) 22%,transparent)' : 'var(--shadow)'};opacity:0;transform:scale(.5)">${done ? icon('check', P ? 44 : 48, 3.2) : `<span>${String(i + 1).padStart(2, '0')}</span>`}</div>
        <div id="ar-t${i}" style="position:absolute;left:${orient === 'h' ? (W / n) * i + 8 : nodeSize + 36}px;top:${orient === 'h' ? p.y + nodeSize / 2 + 18 : p.y - (P ? 70 : 76) / 2};width:${orient === 'h' ? W / n - 16 : W - nodeSize - 48}px;${orient === 'h' ? 'text-align:center;' : ''}opacity:0">
          <div style="font-size:${isCur ? (P ? 32 : 36) : (P ? 28 : 32)}px;font-weight:800;color:${isCur ? 'var(--canvas-ink)' : 'var(--muted)'};line-height:1.2">${esc(s.title)}</div>
          ${s.note ? `<div class="ar-foot" style="margin-top:6px">${esc(s.note)}</div>` : ''}</div>`; }).join('') + `</div>`;
    css += `.ar-node{}`;
    js += steps.map((s, i) => { let t = `tl.to('#ar-n${i}',{opacity:1,scale:1,duration:.45,ease:'back.out(2.2)'},${at(i)});tl.fromTo('#ar-t${i}',{opacity:0,y:12},{opacity:1,y:0,duration:.45},${(+at(i) + 0.1).toFixed(2)});`; if (i > 0) t += `tl.fromTo('#ar-p${i - 1}',{strokeDasharray:1,strokeDashoffset:1,stroke:'var(--accent)'},{strokeDashoffset:0,duration:.3},${(+at(i) - 0.25).toFixed(2)});`; if (i === cur) t += `tl.to('#ar-n${i}',{scale:1.12,duration:.3,yoyo:true,repeat:1},${(+at(i) + 0.4).toFixed(2)});`; return t; }).join('\n');
  } else if (style === 'cards') {
    const cols = orient === 'h' ? n : 1, gap = P ? 14 : 18, cw = (W - gap * (cols - 1)) / cols, rh = orient === 'h' ? ch : (ch - gap * (n - 1)) / n;
    inner += `<div id="ar-cards" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px;display:${orient === 'h' ? 'flex' : 'flex;flex-direction:column'};gap:${gap}px">` +
      steps.map((s, i) => { const isCur = i === cur; return `<div class="ar-card" id="ar-c${i}" style="flex:1;opacity:0;padding:${P ? 20 : 26}px;display:flex;flex-direction:column;gap:10px;justify-content:center;${orient !== 'h' ? 'flex-direction:row;align-items:center;gap:22px;' : ''}${isCur ? 'border:3px solid var(--accent);transform:scale(1.02);' : ''}">
        <div class="ar-num" style="font-size:${P ? 40 : 48}px;color:${isCur ? 'var(--lm-card-acc)' : 'var(--muted)'}">${String(i + 1).padStart(2, '0')}</div>
        <div><div style="font-size:${isCur ? (P ? 30 : 34) : (P ? 26 : 30)}px;font-weight:800;color:var(--ink)">${esc(s.title)}</div>${s.note ? `<div class="ar-foot" style="margin-top:4px">${esc(s.note)}</div>` : ''}</div>
        ${s.icon && orient !== 'h' ? `<span style="margin-left:auto;color:var(--muted)">${icon(s.icon, 36, 2)}</span>` : ''}</div>`; }).join('') + `</div>`;
    js += steps.map((_, i) => landIn(`#ar-c${i}`, at(i) * 0.7, { dur: 0.5, y: 24 })).join('\n') + `tl.to('#ar-c${cur}',{scale:1.06,duration:.3,yoyo:true,repeat:1},${(+at(cur) * 0.7 + 0.5).toFixed(2)});`;
  } else { // chevrons
    const cw = W / n, rh = Math.min(P ? 140 : 180, ch * 0.5);
    inner += `<div id="ar-chev" style="position:absolute;left:0;top:${headH + (ch - rh) / 2}px;width:${W}px;height:${rh}px;display:flex">` +
      steps.map((s, i) => { const fill = i < cur ? 'var(--accent)' : i === cur ? 'var(--accent-2)' : 'var(--lm-soft)'; const ink = i <= cur ? 'var(--accent-ink)' : 'var(--ink)'; return `<div class="ar-chev" id="ar-ch${i}" style="flex:1;position:relative;background:${fill};color:${ink};clip-path:polygon(0 0,calc(100% - 34px) 0,100% 50%,calc(100% - 34px) 100%,0 100%,34px 50%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;opacity:0;padding:0 34px;text-align:center">
        <div class="ar-num" style="font-size:${P ? 28 : 32}px;opacity:.8">${String(i + 1).padStart(2, '0')}</div>
        <div style="font-size:${P ? 26 : 30}px;font-weight:800;line-height:1.15;white-space:nowrap">${esc(s.title)}</div></div>`; }).join('') + `</div>
      <div class="ar-foot" id="ar-note" style="position:absolute;left:0;right:0;top:${headH + (ch + rh) / 2 + 16}px;text-align:center;opacity:0">${esc(steps[cur].note || '')}</div>`;
    js += steps.map((_, i) => `tl.fromTo('#ar-ch${i}',{opacity:0,x:-40},{opacity:1,x:0,duration:.45,ease:'expo.out'},${at(i) * 0.75});`).join('\n') + `tl.fromTo('#ar-note',{opacity:0,y:10},{opacity:1,y:0,duration:.4},${(+at(cur) * 0.75 + 0.3).toFixed(2)});`;
  }
  if (d.footnote) { inner += `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>`; js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},1.8);`; }
  return wrap(ctx, L, inner, css, js, o.duration || 6.6);
}
