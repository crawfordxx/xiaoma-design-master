// 列表家族：pills | banners | cards | checklist | folders | labels | icons
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, icon, popIn, landIn } from './_layout.mjs';

const FALLBACK = [{ label: '第一步：拆解岗位', note: '明确 3–5 项核心能力' }, { label: '第二步：匹配合适的人', note: '按能力而非资历' }, { label: '第三步：小步试点', note: '两周一个周期' }, { label: '第四步：复盘再放大', note: '只放大有效的' }];

export function build(ctx, o) {
  const L = layout(ctx, o), d = o.data || {}, P = L.P;
  const style = o.style || 'pills';
  const items = (Array.isArray(d.items) && d.items.length ? d.items : FALLBACK).slice(0, 8);
  const n = items.length, hi = o.highlight ?? -1, numbered = o.numbered !== false && ['pills', 'cards', 'folders', 'labels'].includes(style);
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 150 : 150) : 0;
  const footH = d.footnote ? 54 : 0;
  const ch = H - headH - footH;
  const gap = P ? 14 : 18;
  let inner = `${head}`, css = baseCSS(o), js = headerJS(0.1);
  const staggerAt = i => (0.3 + i * 0.14).toFixed(2);
  const stampColor = s => /否|失败|未|不|无/.test(s) ? 'var(--neg)' : /可能|待|部分/.test(s) ? 'var(--warn)' : 'var(--pos)';

  if (style === 'labels') {
    // 数字贴片绕一条弧线逐个弹出（贴在口播头部周围）
    const d0 = P ? 560 : 520, cx = P ? W / 2 : W * 0.55, cy = P ? ch * 0.55 : ch * 0.5;
    inner += `<div id="ar-labs" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px">` +
      items.map((it, i) => { const a = (-150 + i * (300 / Math.max(1, n - 1))) * Math.PI / 180; const x = cx + Math.cos(a) * d0 / 2 - 60, y = cy + Math.sin(a) * d0 / 2 - 60; return `<div class="ar-lab" id="ar-l${i}" style="position:absolute;left:${x}px;top:${y}px;width:120px;height:120px;border-radius:26px;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-size:52px;font-weight:800;box-shadow:var(--shadow);opacity:0;transform:scale(.4)"><span>${String(i + 1).padStart(2, '0')}</span><small style="position:absolute;left:0;right:0;bottom:-44px;text-align:center;font-size:${P ? 24 : 26}px;font-weight:700;color:var(--canvas-ink);white-space:nowrap">${esc(it.label)}</small></div>`; }).join('') + `</div>`;
    js += items.map((_, i) => `tl.to('#ar-l${i}',{opacity:1,scale:1,duration:.42,ease:'back.out(2.4)'},${staggerAt(i)});`).join('\n');
  } else if (style === 'icons') {
    const cols = P ? 2 : (n <= 4 ? n : Math.min(n, 4)), rows = Math.ceil(n / cols), cw = (W - gap * (cols - 1)) / cols, rh = (ch - gap * (rows - 1)) / rows;
    inner += `<div id="ar-ics" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:${gap}px">` +
      items.map((it, i) => `<div class="ar-card ar-ic" id="ar-i${i}" style="opacity:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px"><span class="lm-ib is-acc" style="width:${P ? 84 : 96}px;height:${P ? 84 : 96}px;border-radius:24px">${icon(it.icon || ['rocket', 'users', 'shield', 'zap', 'layers', 'chart'][i % 6], P ? 44 : 48, 2)}</span><div style="font-size:${P ? 28 : 32}px;font-weight:700;color:var(--ink);text-align:center">${esc(it.label)}</div>${it.note ? `<div class="ar-foot" style="text-align:center">${esc(it.note)}</div>` : ''}</div>`).join('') + `</div>`;
    js += items.map((_, i) => `tl.fromTo('#ar-i${i}',{opacity:0,y:24,scale:.94},{opacity:1,y:0,scale:1,duration:.5,ease:'expo.out'},${staggerAt(i)});`).join('\n');
  } else {
    const rh = Math.min(P ? 120 : 132, (ch - gap * (n - 1)) / n);
    inner += `<div id="ar-list" style="position:absolute;left:0;top:${headH}px;width:${W}px;display:flex;flex-direction:column;gap:${gap}px">` +
      items.map((it, i) => {
        const isHi = i === hi || (style === 'banners' && i === n - 1 && hi < 0);
        const idx = numbered ? `<span class="ar-num ar-idx" style="font-size:${P ? 30 : 34}px;color:${isHi ? 'var(--accent-ink)' : 'var(--lm-card-acc)'};width:${P ? 56 : 64}px;text-align:center">${String(i + 1).padStart(2, '0')}</span>` : '';
        const chk = style === 'checklist' ? `<span class="ar-chk" id="ar-chk${i}" style="width:${P ? 40 : 44}px;height:${P ? 40 : 44}px;border-radius:50%;border:3px solid var(--lm-card-acc);display:grid;place-items:center;color:var(--accent-ink);flex:none;opacity:0;transform:scale(.4)">${icon('check', P ? 24 : 26, 3)}</span>` : (style === 'checklist' ? '' : '');
        const stamp = o.stamps && it.status ? `<span class="ar-stamp" id="ar-st${i}" style="margin-left:auto;padding:6px 16px;border-radius:10px;border:3px solid ${stampColor(it.status)};color:${stampColor(it.status)};font-size:${P ? 24 : 26}px;font-weight:800;opacity:0;transform:rotate(-6deg) scale(.5)">${esc(it.status)}</span>` : '';
        const prog = `<i class="ar-prog" id="ar-prog${i}" style="position:absolute;left:0;top:0;bottom:0;width:8px;background:var(--accent);border-radius:4px;opacity:0"></i>`;
        let shell = '', cls = 'ar-pill-row';
        if (style === 'pills') shell = `style="height:${rh}px;border-radius:999px;background:${isHi ? 'var(--accent)' : 'var(--lm-card-bg)'};color:${isHi ? 'var(--accent-ink)' : 'var(--ink)'};box-shadow:${isHi ? 'none' : 'var(--lm-card-shadow)'};display:flex;align-items:center;gap:${P ? 14 : 22}px;padding:0 ${P ? 24 : 36}px;border:${isHi ? '0' : 'var(--lm-panel-border)'}"`;
        else if (style === 'banners') { cls = 'ar-banner'; shell = `style="height:${rh}px;margin-left:${i * (P ? 10 : 28)}px;width:calc(100% - ${i * (P ? 10 : 28)}px);background:${isHi ? 'var(--accent)' : 'var(--surface)'};color:${isHi ? 'var(--accent-ink)' : 'var(--ink)'};border:${isHi ? '0' : 'var(--border)'};border-radius:14px;display:flex;align-items:center;gap:${P ? 14 : 22}px;padding:0 ${P ? 24 : 36}px;box-shadow:${isInk(ctx) ? '6px 6px 0 var(--ink)' : 'var(--shadow)'}"`;}
        else if (style === 'cards' || style === 'folders') { cls = 'ar-card'; shell = `style="height:${rh}px;border-radius:${style === 'folders' ? '18px 18px 8px 8px' : '20px'};display:flex;align-items:center;gap:${P ? 14 : 22}px;padding:0 ${P ? 24 : 34}px;position:relative;overflow:visible"`;}
        else { cls = 'ar-card'; shell = `style="height:${rh}px;display:flex;align-items:center;gap:${P ? 14 : 22}px;padding:0 ${P ? 24 : 34}px;position:relative"`;}
        const tab = style === 'folders' ? `<span style="position:absolute;left:${P ? 18 : 28}px;top:-${P ? 26 : 30}px;height:${P ? 26 : 30}px;padding:0 18px;border-radius:10px 10px 0 0;background:${isHi ? 'var(--accent)' : 'var(--surface-2)'};color:${isHi ? 'var(--accent-ink)' : 'var(--muted)'};font-size:${P ? 20 : 22}px;font-weight:700;display:flex;align-items:center">${esc(it.note || it.status || '要点')}</span>` : '';
        return `<div class="ar-row ${cls}" id="ar-row${i}" ${shell}>${prog}${tab}${idx}${chk}<span style="flex:1;font-size:${P ? 30 : 36}px;font-weight:700;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(it.label)}</span>${it.note && style !== 'folders' ? `<span class="ar-foot" style="white-space:nowrap">${esc(it.note)}</span>` : ''}${stamp}</div>`;
      }).join('') + `</div>${d.footnote ? `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>` : ''}`;
    js += items.map((it, i) => {
      let s = style === 'banners' ? `tl.fromTo('#ar-row${i}',{opacity:0,x:-40},{opacity:1,x:0,duration:.55,ease:'expo.out'},${staggerAt(i)});` : style === 'pills' ? `tl.fromTo('#ar-row${i}',{opacity:0,scaleX:.6,transformOrigin:'0 50%'},{opacity:1,scaleX:1,duration:.5,ease:'expo.out'},${staggerAt(i)});` : `tl.fromTo('#ar-row${i}',{opacity:0,y:26},{opacity:1,y:0,duration:.5,ease:'expo.out'},${staggerAt(i)});`;
      if (style === 'checklist') s += `tl.to('#ar-chk${i}',{opacity:1,scale:1,duration:.36,ease:'back.out(2.2)'},${(0.6 + i * 0.14).toFixed(2)});tl.fromTo('#ar-chk${i}',{backgroundColor:'transparent'},{backgroundColor:'var(--accent)',duration:.3},${(0.6 + i * 0.14).toFixed(2)});`;
      if (o.stamps && it.status) s += `tl.to('#ar-st${i}',{opacity:1,scale:1,duration:.4,ease:'back.out(2)'},${(0.75 + i * 0.14).toFixed(2)});`;
      return s;
    }).join('\n');
    if (o.progressive) { js += items.map((_, i) => `tl.to('.ar-prog',{opacity:0,duration:.15},${(0.8 + i * 0.5).toFixed(2)});tl.to('#ar-prog${i}',{opacity:1,duration:.15},${(0.8 + i * 0.5).toFixed(2)});`).join('\n'); }
    if (d.footnote) js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},1.8);`;
  }
  return wrap(ctx, L, inner, css, js, o.duration || 6.6);
}
const isInk = ctx => (ctx.theme || {}).surfaceMode === 'ink-border';
