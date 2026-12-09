// 可组合的 UI / 拟物外壳 / 口播窗 / 入场动效积木：所有镜头共用，保证 16 套风格下字都读得清、四种画幅都排得开。

export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function presenterBox({ media, poster, width, height, pos = '50% 30%', radius = '0px', border = 'none', id = 'bm-presenter', extraClass = '' }) {
  const inner = media
    ? `<video id="${id}-vid" src="${esc(media)}" ${poster ? `poster="${esc(poster)}"` : ''} muted playsinline loop preload="auto" data-start="0" data-track-index="0" style="width:100%;height:100%;object-fit:cover;object-position:${pos};display:block;"></video>`
    : (poster
      ? `<img src="${esc(poster)}" alt="Presenter" style="width:100%;height:100%;object-fit:cover;object-position:${pos};display:block;" />`
      : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#1f2937,#0f172a);display:grid;place-items:center;color:#fff;font-size:28px;font-weight:700;">Presenter</div>`);
  return `<div id="${id}" class="bm-presenter ${extraClass}" style="width:${width};height:${height};border-radius:${radius};border:${border};overflow:hidden;position:relative;background:#0a0c10;">${inner}</div>`;
}

export function macWindow({ id = 'bm-win', title = 'app.workspace.dev', url = '', body = '', width = '100%', height = '100%', extraClass = '' }) {
  return `
<div id="${id}" class="bm-card bm-win ${extraClass}" style="width:${width};height:${height};display:flex;flex-direction:column;overflow:hidden;">
  <div class="bm-win-bar" style="height:52px;flex:none;display:flex;align-items:center;gap:10px;padding:0 20px;border-bottom:1.5px solid var(--rule);background:var(--surface-2);">
    <span style="width:14px;height:14px;border-radius:50%;background:#ef4444;display:inline-block;"></span>
    <span style="width:14px;height:14px;border-radius:50%;background:#f59e0b;display:inline-block;"></span>
    <span style="width:14px;height:14px;border-radius:50%;background:#22c55e;display:inline-block;"></span>
    <div class="mono" style="margin-left:14px;flex:1;font-size:20px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:var(--surface);border:1px solid var(--rule);border-radius:8px;padding:5px 14px;">${esc(url || title)}</div>
  </div>
  <div class="bm-win-body" style="flex:1;position:relative;overflow:hidden;padding:24px;">${body}</div>
</div>`;
}

export function phoneMockup({ id = 'bm-phone', status = '9:41', title = '', body = '', width = '380px', height = '740px', extraClass = '' }) {
  return `
<div id="${id}" class="bm-phone ${extraClass}" style="width:${width};height:${height};border-radius:48px;background:#0d0f14;padding:14px;box-shadow:0 32px 72px rgba(0,0,0,0.48), inset 0 0 0 2px rgba(255,255,255,0.16);display:flex;flex-direction:column;position:relative;">
  <div style="flex:1;background:var(--surface);color:var(--ink);border-radius:36px;overflow:hidden;display:flex;flex-direction:column;position:relative;">
    <div style="height:44px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 24px;font-size:17px;font-weight:700;color:var(--ink);">
      <span class="mono">${esc(status)}</span>
      <span style="width:94px;height:24px;border-radius:999px;background:#0b0d12;display:inline-block;"></span>
      <span class="mono" style="font-size:15px;">5G 98%</span>
    </div>
    ${title ? `<div style="padding:10px 22px 12px;border-bottom:1.5px solid var(--rule);font-size:22px;font-weight:800;">${esc(title)}</div>` : ''}
    <div style="flex:1;padding:18px 20px;overflow:hidden;position:relative;">${body}</div>
  </div>
</div>`;
}

export function paperClip({ id = 'bm-paper', masthead = 'RESEARCH REPORT · 2026', headline = '', lines = [], highlightIdx = 1, badge = '', extraClass = '' }) {
  return `
<div id="${id}" class="bm-paper ${extraClass}" style="background:var(--surface);color:var(--ink);border:var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:34px 38px;position:relative;overflow:hidden;">
  <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--rule);padding-bottom:14px;margin-bottom:20px;">
    <span class="mono" style="font-size:20px;font-weight:700;letter-spacing:0.08em;color:var(--muted);">${esc(masthead)}</span>
    ${badge ? `<span style="background:var(--accent);color:var(--accent-ink);font-size:19px;font-weight:800;padding:5px 14px;border-radius:6px;">${esc(badge)}</span>` : ''}
  </div>
  ${headline ? `<div class="display" style="font-size:44px;font-weight:800;line-height:1.15;margin-bottom:20px;">${esc(headline)}</div>` : ''}
  <div style="display:flex;flex-direction:column;gap:14px;">
    ${lines.map((ln, idx) => idx === highlightIdx
      ? `<div class="bm-hl-line" style="font-size:30px;line-height:1.42;font-weight:700;position:relative;display:inline-block;padding:4px 10px;"><span class="bm-hl-bar" style="position:absolute;inset:0;background:var(--accent);opacity:0.28;transform-origin:left center;border-radius:6px;"></span><span style="position:relative;z-index:1;">${esc(ln)}</span></div>`
      : `<div style="font-size:27px;line-height:1.45;color:var(--muted);">${esc(ln)}</div>`
    ).join('')}
  </div>
</div>`;
}

export function stampTag({ id = 'bm-stamp', text = 'VERIFIED', tone = 'accent', rotate = -8 }) {
  const colorMap = { accent: 'var(--accent)', pos: 'var(--pos)', neg: 'var(--neg)', warn: 'var(--warn)' };
  const c = colorMap[tone] || 'var(--accent)';
  return `<div id="${id}" class="bm-stamp display" style="display:inline-flex;align-items:center;justify-content:center;padding:12px 28px;border:5px solid ${c};border-radius:12px;color:${c};font-size:44px;font-weight:900;letter-spacing:0.06em;transform:rotate(${rotate}deg);background:color-mix(in srgb,${c} 12%,var(--surface));box-shadow:0 10px 26px rgba(0,0,0,0.22);">${esc(text)}</div>`;
}

export function hudFrameCSS() {
  return `
.bm-hud-corners{position:relative;}
.bm-hud-corners::before,.bm-hud-corners::after{content:"";position:absolute;width:30px;height:30px;border-color:var(--accent);border-style:solid;pointer-events:none;}
.bm-hud-corners::before{left:-2px;top:-2px;border-width:4px 0 0 4px;}
.bm-hud-corners::after{right:-2px;bottom:-2px;border-width:0 4px 4px 0;}
`;
}

export function headerBlock({ kicker = '', title = '', subtitle = '', align = 'left', size = 64 }) {
  const ta = align === 'center' ? 'text-align:center;align-items:center;' : '';
  return `
<div class="bm-header" style="display:flex;flex-direction:column;gap:8px;${ta}">
  ${kicker ? `<div class="eyebrow bm-kicker" style="font-size:22px;font-weight:800;">${esc(kicker)}</div>` : ''}
  ${title ? `<h1 class="display bm-title" style="font-size:${size}px;font-weight:900;line-height:1.08;color:var(--canvas-ink);">${esc(title)}</h1>` : ''}
  ${subtitle ? `<p class="bm-sub" style="font-size:28px;font-weight:500;line-height:1.3;color:color-mix(in srgb,var(--canvas-ink) 72%,transparent);">${esc(subtitle)}</p>` : ''}
</div>`;
}

// ---- Finished-video moves ------------------------------------------------------------------
// A clip should read as edited video, not a web page: few words, big type, entrances that resolve out of
// blur, one clear main move, then rest on the result. These return GSAP lines for an effect's `js`.

// Resolve out of blur and a slight over-scale (the standard title / keyword entrance).
export const resolveIn = (sel, at, { dur = 0.7, blur = 16, scale = 1.06, y = 0, x = 0, stagger = 0, ease = 'power3.out' } = {}) =>
  `tl.from(${JSON.stringify(sel)},{opacity:0,scale:${scale},x:${x},y:${y},filter:'blur(${blur}px)',duration:${dur},ease:${JSON.stringify(ease)},stagger:${stagger},clearProps:'filter'},${at});`;

// A card that lands with depth: tips forward out of perspective and settles.
export const landIn = (sel, at, { dur = 0.85, y = 46, tilt = 14, scale = 0.94, stagger = 0 } = {}) =>
  `tl.from(${JSON.stringify(sel)},{opacity:0,y:${y},scale:${scale},rotationX:${tilt},transformPerspective:1400,transformOrigin:'50% 100%',duration:${dur},ease:'expo.out',stagger:${stagger}},${at});`;

// A small element that pops in with a little overshoot (ticks, chips, badges).
export const popIn = (sel, at, { dur = 0.42, stagger = 0, from = 0 } = {}) =>
  `tl.from(${JSON.stringify(sel)},{opacity:0,scale:${from},duration:${dur},ease:'back.out(2.2)',stagger:${stagger}},${at});`;

// Split a headline into word spans so the words can resolve one after another.
export const words = (text, escFn = esc, cls = 'kw') => {
  const raw = String(text ?? '').trim();
  const cjk = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(raw);
  const parts = cjk ? [...raw].filter(ch => ch !== ' ') : raw.split(/\s+/).filter(Boolean);
  return parts.map(w => `<span class="${cls}" style="display:inline-block;white-space:pre;">${escFn(w)}${cjk ? '' : ' '}</span>`).join('');
};

// ---- Image slots that accept footage ---------------------------------------------------------
export const isVideo = src => /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(String(src || ''));
// A slot filled with a video plays as silent footage (the builder gives it clip timing); anything else is an <img>.
// Style it by class, not by the `img` tag, so both cases get the same CSS.
export function slotMedia(src, { cls = '', alt = '', key = 'slot', style = '', id = '' } = {}) {
  if (!src) return '';
  const idAttr = id ? ` id="${esc(id)}"` : '';
  const st = style ? ` style="${esc(style)}"` : '';
  return isVideo(src)
    ? `<video${idAttr} class="${esc(cls)}" src="${esc(src)}" aria-label="${esc(alt)}" muted playsinline loop preload="auto" data-image-slot="${esc(key)}"${st}></video>`
    : `<img${idAttr} class="${esc(cls)}" src="${esc(src)}" alt="${esc(alt)}" data-image-slot="${esc(key)}"${st}>`;
}
