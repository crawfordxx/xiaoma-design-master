// 照片拼贴：fan | stack | wall | board（无图时用色块 + 图标 + 图注占位）
import { layout, wrap, header, headerJS, baseCSS, esc, icon, popIn, landIn, slotMedia } from './_layout.mjs';

const DEF = { title: '同款照片', photos: [{ caption: '街角' }, { caption: '咖啡馆' }, { caption: '展览' }, { caption: '夜色' }, { caption: '书店' }, { caption: '地铁' }] };

export function build(ctx, o) {
  const L = layout(ctx, o), d = { ...DEF, ...(o.data || {}) }, P = L.P;
  const style = o.style || 'fan';
  const photos = (Array.isArray(d.photos) && d.photos.length ? d.photos : DEF.photos).slice(0, style === 'wall' ? 16 : 7);
  const n = photos.length, sel = o.selectIndex ?? -1;
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0, ch = H - headH;
  const TINT = ['color-mix(in srgb,var(--accent) 30%,var(--surface))', 'color-mix(in srgb,var(--accent-2) 30%,var(--surface))', 'color-mix(in srgb,var(--pos) 22%,var(--surface))', 'color-mix(in srgb,var(--warn) 26%,var(--surface))'];
  const photoEl = (p, i, w, h, cls) => {
    const src = p.image && ctx.images ? ctx.images[p.image] : null;
    const box = `width:${w}px;height:${h}px;border-radius:${P ? 14 : 16}px;overflow:hidden;position:relative;background:${TINT[i % 4]};flex:none`;
    const cap = p.caption ? `<div style="position:absolute;left:0;right:0;bottom:0;padding:10px 14px;background:linear-gradient(transparent,rgba(0,0,0,.55));color:#fff;font-size:${P ? 20 : 22}px;font-weight:700">${esc(p.caption)}</div>` : '';
    if (src) return `<div class="${cls}" style="${box}">${slotMedia(src, { cls: 'ar-img', key: p.image, alt: p.caption || '' })}${cap}</div>`;
    return `<div class="${cls}" style="${box};display:grid;place-items:center;color:var(--ink)">${icon(['photo', 'users', 'star', 'heart'][i % 4], P ? 56 : 64, 1.8)}${cap}</div>`;
  };

  let inner = `${head}`, css = baseCSS(o) + `.ar-img{width:100%;height:100%;object-fit:cover;display:block}`, js = headerJS(0.1);
  const at = i => (0.3 + i * 0.16).toFixed(2);

  if (style === 'fan') {
    const cw = P ? 300 : 320, chh = cw * 1.25, cx = W / 2, cy = headH + ch * 0.55;
    inner += `<div style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px">${photos.map((p, i) => { const k = i - (n - 1) / 2; const rot = k * (P ? 7 : 9); return `<div class="ar-ph" id="ar-p${i}" style="position:absolute;left:${cx - cw / 2 + k * (P ? 54 : 86)}px;top:${cy - chh / 2 + Math.abs(k) * 16}px;opacity:0;transform:rotate(${rot}deg) translateY(50px);transform-origin:50% 120%">${photoEl(p, i, cw, chh, 'ar-card')}</div>`; }).join('')}</div>`;
    js += photos.map((_, i) => `tl.to('#ar-p${i}',{opacity:1,y:0,duration:.55,ease:'expo.out'},${at(i)});`).join('') + (sel >= 0 ? `tl.to('#ar-p${sel}',{y:-80,scale:1.08,boxShadow:'0 0 0 5px var(--accent)',duration:.6,ease:'expo.out'},1.7);` : '');
  } else if (style === 'stack') {
    const cw = P ? 420 : 400, chh = cw * 0.7;
    inner += `<div style="position:absolute;left:${(W - cw) / 2}px;top:${headH + (ch - chh) / 2}px;width:${cw}px;height:${chh}px">${photos.slice(0, 5).map((p, i) => `<div class="ar-ph" id="ar-p${i}" style="position:absolute;inset:0;opacity:0;transform:translateY(${i * 8}px) scale(${1 - i * 0.04}) rotate(${(i % 2 ? 1 : -1) * i * 1.5}deg)">${photoEl(p, i, cw, chh, 'ar-card')}</div>`).join('')}</div>
      <div id="ar-row" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px;display:flex;gap:${P ? 10 : 16}px;align-items:center;justify-content:center;opacity:0">${photos.slice(0, 5).map((p, i) => `<div style="flex:1;max-width:${(W - 80) / 5}px;display:flex;align-items:center;gap:8px;font-size:${P ? 22 : 26}px;font-weight:700;color:var(--ink);background:var(--lm-card-bg);border:var(--lm-panel-border);border-radius:12px;padding:${P ? 12 : 14}px ${P ? 14 : 18}px;white-space:nowrap;overflow:hidden"><span style="width:${P ? 28 : 32}px;height:${P ? 28 : 32}px;border-radius:50%;background:var(--pos);color:#fff;display:grid;place-items:center;flex:none">${icon('check', P ? 16 : 18, 3)}</span><span style="overflow:hidden;text-overflow:ellipsis">${esc(p.caption || '')}</span></div>`).join('')}</div>`;
    js += photos.slice(0, 5).map((_, i) => `tl.to('#ar-p${i}',{opacity:1,duration:.35},${(0.3 + i * 0.45).toFixed(2)});` + (i > 0 ? `tl.to('#ar-p${i - 1}',{opacity:0,y:-30,duration:.3},${(0.3 + i * 0.45).toFixed(2)});` : '')).join('') + `tl.to('#ar-p${Math.min(4, n - 1)}',{opacity:0,scale:.9,duration:.4},2.8);tl.fromTo('#ar-row',{opacity:0,y:30},{opacity:1,y:0,duration:.6,ease:'expo.out'},2.9);`;
  } else if (style === 'wall') {
    const cols = P ? 3 : 4, rows = Math.ceil(n / cols), g = 12, cw = (W - g * (cols - 1)) / cols, chh = Math.min((ch - g * (rows - 1)) / rows, cw * 0.8);
    inner += `<div style="position:absolute;left:0;top:${headH}px;width:${W}px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:${g}px">${photos.map((p, i) => `<div id="ar-p${i}" style="opacity:0">${photoEl(p, i, cw, chh, 'ar-card')}</div>`).join('')}</div>`;
    js += photos.map((_, i) => landIn(`#ar-p${i}`, 0.25 + i * 0.07, { dur: 0.45, y: 24, scale: 0.92 })).join('');
  } else { // board：大小不一的板，最后吸附整齐
    const big = { w: W * 0.5, h: ch * 0.58 }, small = { w: W * 0.22, h: ch * 0.28 };
    const layoutPos = [[0, 0, big.w, big.h], [big.w + 16, 0, small.w, small.h], [big.w + 16 + small.w + 16, 0, W - big.w - small.w - 32, small.h], [big.w + 16, small.h + 16, W - big.w - 16, ch - small.h - 16]];
    inner += `<div style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px">${photos.slice(0, 4).map((p, i) => { const [x, y, w, h] = layoutPos[i] || layoutPos[3]; const dx = (i * 37) % 60 - 30, dy = (i * 53) % 50 - 25; return `<div class="ar-ph" id="ar-p${i}" style="position:absolute;left:${x + dx}px;top:${y + dy}px;opacity:0;transform:rotate(${(i % 2 ? 1 : -1) * (3 + i)}deg)">${photoEl(p, i, w, h, 'ar-card')}</div>`; }).join('')}</div>`;
    js += photos.slice(0, 4).map((p, i) => { const [x, y] = layoutPos[i] || layoutPos[3]; const dx = (i * 37) % 60 - 30, dy = (i * 53) % 50 - 25; return landIn(`#ar-p${i}`, 0.25 + i * 0.15, { dur: 0.45, y: 30 }) + `tl.to('#ar-p${i}',{left:${Math.round(x)},top:${Math.round(y)},rotate:0,duration:.7,ease:'power3.inOut'},1.6);`; }).join('');
  }
  if (d.footnote) { inner += `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>`; js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},2.2);`; }
  return wrap(ctx, L, inner, css, js, o.duration || 7);
}
