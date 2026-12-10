// 卡片网格：grid | bento | fan | stack
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, icon, popIn, landIn, slotMedia } from './_layout.mjs';

const FALLBACK = [{ title: '获客', note: '内容 + 渠道', icon: 'users', value: '32', unit: '%' }, { title: '转化', note: '落地页重构', icon: 'zap', value: '4.2', unit: '倍' }, { title: '复购', note: '会员体系', icon: 'heart', value: '58', unit: '%' }, { title: '口碑', note: '推荐率', icon: 'star', value: '71', unit: '%' }, { title: '效率', note: '交付周期', icon: 'clock', value: '-37', unit: '%' }, { title: '成本', note: '单客成本', icon: 'dollar', value: '-22', unit: '%' }];

export function build(ctx, o) {
  const L = layout(ctx, o), d = o.data || {}, P = L.P;
  const style = o.style || 'grid';
  const cards = (Array.isArray(d.cards) && d.cards.length ? d.cards : FALLBACK).slice(0, 16);
  const n = cards.length, { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 150 : 150) : 0;
  const footH = d.footnote ? 54 : 0;
  const ch = H - headH - footH, gap = P ? 14 : 20;
  const badge = o.badgeIndex ?? -1, sel = o.selectIndex ?? -1;
  let inner = `${head}`, css = baseCSS(o), js = headerJS(0.1);
  const at = i => (0.3 + i * 0.11).toFixed(2);
  const media = (c, i, h) => {
    const src = c.image && ctx.images ? ctx.images[c.image] : null;
    const box = `width:100%;height:${h}px;border-radius:${P ? 14 : 16}px;overflow:hidden;position:relative;background:var(--surface-2);flex:none`;
    if (src) return `<div style="${box}">${slotMedia(src, { cls: 'ar-img', key: c.image, alt: c.title || '' })}<style>.ar-img{width:100%;height:100%;object-fit:cover;display:block}</style></div>`;
    return `<div style="${box};display:grid;place-items:center;color:var(--lm-ib-ink)">${icon(c.icon || ['photo', 'chart', 'users', 'zap'][i % 4], P ? 44 : 52, 2)}</div>`;
  };
  const numBlock = c => (c.value !== undefined) ? `<div class="ar-num" style="font-size:${P ? 54 : 64}px;color:var(--lm-card-acc)"><span id="ar-n-${c._i}">${esc(c.value)}</span><span style="font-size:${P ? 26 : 30}px;color:var(--muted)">${esc(c.unit || '')}</span></div>` : '';
  cards.forEach((c, i) => c._i = i);

  if (style === 'grid' || style === 'bento') {
    const big = style === 'bento';
    const cols = o.cols || (P ? 2 : big ? 3 : Math.min(n, P ? 2 : (n <= 4 ? n : 3))), rows = o.rows || Math.ceil(n / cols);
    const cw = (W - gap * (cols - 1)) / cols, rh = (ch - gap * (rows - 1)) / rows;
    inner += `<div id="ar-grid" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px;display:grid;grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr);gap:${gap}px">` +
      cards.map((c, i) => {
        const isBig = big && i === 0, isBadge = i === badge;
        const imgH = isBig ? (rh * 2 + gap) * 0.5 : Math.max(60, rh - (P ? 130 : 150));
        return `<div class="ar-card ar-cell" id="ar-c${i}" style="grid-column:${isBig ? 'span 2' : 'auto'};grid-row:${isBig ? 'span 2' : 'auto'};opacity:0;padding:${P ? 16 : 22}px;display:flex;flex-direction:column;gap:12px;position:relative;overflow:hidden;${isBadge ? 'border:3px solid var(--accent)' : ''}">
          ${media(c, i, imgH)}
          ${numBlock(c)}
          <div style="font-size:${isBig ? (P ? 36 : 44) : (P ? 28 : 32)}px;font-weight:700;color:var(--ink);line-height:1.15">${esc(c.title)}</div>
          ${c.note ? `<div class="ar-foot">${esc(c.note)}</div>` : ''}
          ${isBadge ? `<span class="ar-tag" id="ar-badge" style="position:absolute;right:${P ? 14 : 20}px;top:${P ? 14 : 20}px;opacity:0;transform:scale(.5)">${esc(c.badge || '优先')}</span>` : ''}
        </div>`;
      }).join('') + `</div>`;
    js += cards.map((c, i) => (i === badge ? popIn(`#ar-c${i}`, at(i), { dur: 0.5, from: 0.7 }) : landIn(`#ar-c${i}`, at(i), { dur: 0.6, y: 30 })) + (c.value !== undefined && /^[\d.\-]+$/.test(String(c.value)) ? countUp(`ar-n-${i}`, c.value, +at(i) + 0.2, { dur: 1 }) : '')).join('\n') + (badge >= 0 ? `tl.to('#ar-badge',{opacity:1,scale:1,duration:.4,ease:'back.out(2.2)'},${(+at(badge) + 0.4).toFixed(2)});` : '');
  } else if (style === 'fan') {
    const cw = P ? Math.min(W * 0.6, 360) : 340, chh = cw * 1.3;
    const cx = W / 2, baseY = ch * 0.62;
    inner += `<div id="ar-fan" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px">` +
      cards.slice(0, 7).map((c, i) => { const k = i - (Math.min(n, 7) - 1) / 2; const rot = k * (P ? 9 : 11); const dx = k * (P ? 60 : 90); return `<div class="ar-card ar-fan-card" id="ar-c${i}" style="position:absolute;left:${cx - cw / 2 + dx}px;top:${baseY - chh / 2 + Math.abs(k) * 18}px;width:${cw}px;height:${chh}px;opacity:0;transform:rotate(${rot}deg) translateY(40px);transform-origin:50% 120%;padding:16px;display:flex;flex-direction:column;gap:10px">${media(c, i, cw * 0.72)}<div style="font-size:${P ? 26 : 30}px;font-weight:700;color:var(--ink)">${esc(c.title)}</div>${c.note ? `<div class="ar-foot">${esc(c.note)}</div>` : ''}</div>`; }).join('') + `</div>`;
    js += cards.slice(0, 7).map((c, i) => `tl.to('#ar-c${i}',{opacity:1,y:0,duration:.55,ease:'expo.out'},${at(i)});`).join('\n') +
      (sel >= 0 ? `tl.to('#ar-c${sel}',{y:-70,scale:1.08,boxShadow:'0 0 0 4px var(--accent)',duration:.6,ease:'expo.out'},1.6);` : '');
  } else { // stack：同款卡叠成一摞，最前一张依次替换，最后排开成一行
    const m = Math.min(n, 5), cw = P ? Math.min(W * 0.7, 420) : 400, chh = cw * 0.72;
    inner += `<div id="ar-stack" style="position:absolute;left:${(W - cw) / 2}px;top:${headH + (ch - chh) / 2}px;width:${cw}px;height:${chh}px">` +
      cards.slice(0, m).map((c, i) => `<div class="ar-card ar-stack-card" id="ar-c${i}" style="position:absolute;inset:0;opacity:0;padding:18px;display:flex;gap:16px;align-items:center;transform:translateY(${i * 6}px) scale(${1 - i * 0.03})">${media(c, i, chh - 36)}<div style="flex:1"><div style="font-size:${P ? 28 : 32}px;font-weight:700;color:var(--ink)">${esc(c.title)}</div>${c.note ? `<div class="ar-foot">${esc(c.note)}</div>` : ''}</div></div>`).join('') + `</div>
      <div id="ar-row" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px;display:flex;gap:${gap}px;align-items:center;justify-content:center;opacity:0">${cards.slice(0, m).map((c, i) => `<div style="flex:1;max-width:${(W - gap * (m - 1)) / m}px;display:flex;align-items:center;gap:10px;font-size:${P ? 24 : 28}px;font-weight:700;color:var(--ink);background:var(--lm-card-bg);border:var(--lm-panel-border);border-radius:14px;padding:${P ? 14 : 18}px ${P ? 16 : 22}px"><span style="width:${P ? 30 : 34}px;height:${P ? 30 : 34}px;border-radius:50%;background:var(--pos);color:#fff;display:grid;place-items:center;flex:none">${icon('check', P ? 18 : 20, 3)}</span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.title)}</span></div>`).join('')}</div>`;
    js += cards.slice(0, m).map((c, i) => `tl.to('#ar-c${i}',{opacity:1,duration:.35},${(0.3 + i * 0.45).toFixed(2)});` + (i > 0 ? `tl.to('#ar-c${i - 1}',{opacity:0,y:-30,duration:.3},${(0.3 + i * 0.45).toFixed(2)});` : '')).join('\n') +
      `tl.to('#ar-stack',{opacity:0,scale:.9,duration:.4},2.8);tl.fromTo('#ar-row',{opacity:0,y:30},{opacity:1,y:0,duration:.6,ease:'expo.out'},2.9);`;
  }
  if (d.footnote) { inner += `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>`; js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},1.8);`; }
  return wrap(ctx, L, inner, css, js, o.duration || 6.8);
}
