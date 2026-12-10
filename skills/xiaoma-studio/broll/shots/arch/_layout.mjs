// 版式与动效积木：所有 archetype 共用。
// layout() 按口播窗模式算出内容区（在安全区内），presenter() 画口播窗；stagger/count/draw 等返回 GSAP 语句字符串。
import { lmCSS, lmIcon, lmWords, esc, lmCursor, lmEyebrow } from '../_lm-kit.mjs';
import { presenterBox, macWindow, phoneMockup, words, slotMedia } from '../_visual-kit.mjs';

export { lmCSS, lmIcon, lmWords, esc, lmCursor, lmEyebrow, presenterBox, macWindow, phoneMockup, words, slotMedia };
// 下面三个用 fromTo 收到 opacity:1 / scale:1（原 visual-kit 的 from 版本在元素带内联 opacity:0 时会"从 0 补到 0"，永远不显示）
export const popIn = (sel, at, { dur = 0.42, from = 0.5 } = {}) => `tl.fromTo(${JSON.stringify(sel)},{opacity:0,scale:${from}},{opacity:1,scale:1,duration:${dur},ease:'back.out(2.2)'},${at});`;
export const landIn = (sel, at, { dur = 0.7, y = 30, scale = 0.95, stagger = 0 } = {}) => `tl.fromTo(${JSON.stringify(sel)},{opacity:0,y:${y},scale:${scale}},{opacity:1,y:0,scale:1,duration:${dur},ease:'expo.out',stagger:${stagger}},${at});`;
export const resolveIn = (sel, at, { dur = 0.6, blur = 10, scale = 1.04, y = 0, stagger = 0 } = {}) => `tl.fromTo(${JSON.stringify(sel)},{opacity:0,scale:${scale},y:${y},filter:'blur(${blur}px)'},{opacity:1,scale:1,y:0,filter:'blur(0px)',duration:${dur},ease:'expo.out',stagger:${stagger},clearProps:'filter'},${at});`;
// 补充图标（视觉库里没有的）
const EXTRA = {
  photo: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M15.5 20a5 5 0 0 1 6-4.5"/>',
  star: '<path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z"/>',
  heart: '<path d="M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11z"/>',
  dollar: '<path d="M12 3v18M17 7.5c0-2-2.2-3-5-3s-5 1-5 3 1.8 2.8 5 3.3 5 1.3 5 3.4-2.2 3.3-5 3.3-5-1.2-5-3.2"/>',
  trendingUp: '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  trendingDown: '<path d="M3 7l6 6 4-4 8 8"/><path d="M14 17h7v-7"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7v.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v11h14V10"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  file: '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5"/>',
  folder: '<path d="M3 6h7l2 2h9v12H3z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
};
const extraIcon = (name, size, sw, stroke) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EXTRA[name]}</svg>`;

export const ICONS = ['sparkle', 'check', 'send', 'arrowRight', 'rocket', 'globe', 'message', 'layers', 'chart', 'grid', 'pulse', 'book', 'play', 'cpu', 'gpu', 'ram', 'disk', 'mic', 'map', 'pin', 'sun', 'cloud', 'zap', 'shield', 'clock', 'sliders'];
export const icon = (name, size = 24, sw = 2, stroke = 'currentColor') => EXTRA[name] ? extraIcon(name, size, sw, stroke) : lmIcon(ICONS.includes(name) ? name : ICONS[[...String(name || 'x')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % ICONS.length], { size, sw, stroke });
export const num = v => { const m = String(v ?? '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/); return m ? Number(m[0]) : NaN; };
export const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const isCJK = s => /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(String(s ?? ''));

// 数字滚动：元素 id、目标值、起始时间；digits 小数位，prefix/suffix 前后缀
export function countUp(id, value, at, { dur = 1.1, digits = 0, prefix = '', suffix = '', from = 0 } = {}) {
  const key = 'c_' + String(id).replace(/[^a-z0-9]/gi, '_');
  return `const ${key}={v:${Number(from) || 0}};tl.to(${key},{v:${Number(value) || 0},duration:${dur},ease:'power3.out',onUpdate(){const el=document.getElementById(${JSON.stringify(id)});if(el)el.textContent=${JSON.stringify(prefix)}+Number(${key}.v).toLocaleString('en-US',{minimumFractionDigits:${digits},maximumFractionDigits:${digits}})+${JSON.stringify(suffix)};}},${at});`;
}

// 口播窗模式 → 内容区几何（设计像素，已避开安全区和字幕带）
//   none | circle | rounded | phone | left-strip | right-strip | vertical | dual | corner | split
export function layout(ctx, o = {}) {
  const W = ctx.width || 1920, H = ctx.height || 1080, P = !!ctx.portrait, S = ctx.safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  let mode = o.presenter || 'none';
  if (!ctx.media && !ctx.poster && mode !== 'none' && !o.keepPresenter) mode = 'none';   // 没素材就退成全屏内容
  if (P && ['left-strip', 'right-strip', 'vertical', 'split'].includes(mode)) mode = ctx.split ? 'vertical' : 'none';
  const T = S.top, B = H - S.bottom, X = S.side, CW = W - 2 * S.side, CH = B - T;
  const box = { x: X, y: T, w: CW, h: CH };
  let pres = '', presBox = null;
  const frame = (w, h) => (ctx.frame ? ctx.frame(w, h) : '50% 30%');
  if (mode === 'circle') {
    const d = P ? Math.min(420, CW * 0.6) : 360; presBox = { x: P ? W / 2 - d / 2 : W - S.side - d - 24, y: P ? B - d - 20 : T + 40, w: d, h: d };
    if (!P) { box.w = CW - d - 64; }
    pres = `<div class="ar-pres" id="ar-pres" style="position:absolute;left:${presBox.x}px;top:${presBox.y}px;width:${d}px;height:${d}px;border-radius:50%;overflow:hidden;border:4px solid var(--accent);box-shadow:var(--shadow)">${presenterBox({ media: ctx.media, poster: ctx.poster, width: '100%', height: '100%', pos: frame(d, d), id: 'ar-pv' })}</div>`;
  } else if (mode === 'rounded' || mode === 'corner') {
    const w = P ? CW : (mode === 'corner' ? 520 : 620), h = P ? Math.min(540, CH * 0.55) : (mode === 'corner' ? 330 : 420);
    presBox = { x: W - S.side - w, y: (mode === 'corner' || P) ? B - h : T + 60, w, h };
    if (!P) box.w = CW - w - 56; else { presBox.x = X; box.h = CH - h - 28; }
    pres = `<div class="ar-pres lm-card" id="ar-pres" style="position:absolute;left:${presBox.x}px;top:${presBox.y}px;width:${w}px;height:${h}px;border-radius:${P ? 28 : 24}px;overflow:hidden;opacity:0">${presenterBox({ media: ctx.media, poster: ctx.poster, width: '100%', height: '100%', pos: frame(w, h), id: 'ar-pv' })}</div>`;
  } else if (mode === 'phone') {
    const w = P ? 420 : 400, h = Math.min(w * 2.05, P ? 760 : CH); const pw = w + 24, ph = h + 24;
    presBox = { x: P ? W / 2 - pw / 2 : W - S.side - pw, y: P ? B - ph : T + (CH - ph) / 2, w: pw, h: ph };
    if (!P) box.w = CW - pw - 56; else box.h = CH - ph - 28;
    pres = `<div id="ar-pres" style="position:absolute;left:${presBox.x}px;top:${presBox.y}px;width:${pw}px;height:${ph}px;opacity:0">${phoneMockup({ id: 'ar-phone', body: `<div style="position:absolute;inset:0">${presenterBox({ media: ctx.media, poster: ctx.poster, width: '100%', height: '100%', pos: frame(w, h), id: 'ar-pv' })}</div>`, width: '100%', height: '100%' })}</div>`;
  } else if (mode === 'left-strip' || mode === 'right-strip') {
    const w = P ? CW : Math.round(W * 0.26); presBox = { x: mode === 'left-strip' ? 0 : W - w, y: 0, w, h: H };
    box.x = mode === 'left-strip' ? w + 48 : X; box.w = CW - w - 48;
    pres = `<div class="ar-pres" id="ar-pres" style="position:absolute;left:${presBox.x}px;top:0;width:${w}px;height:${H}px;overflow:hidden">${presenterBox({ media: ctx.media, poster: ctx.poster, width: '100%', height: '100%', pos: frame(w, H), id: 'ar-pv' })}</div>`;
  } else if (mode === 'vertical') {
    const w = P ? CW : 560, h = P ? 540 : CH; presBox = P ? { x: X, y: B - h, w, h } : { x: W - S.side - w, y: T, w, h };
    if (!P) box.w = CW - w - 56; else box.h = CH - h - 28;
    pres = `<div class="ar-pres lm-card" id="ar-pres" style="position:absolute;left:${presBox.x}px;top:${presBox.y}px;width:${w}px;height:${h}px;border-radius:28px;overflow:hidden;opacity:0">${presenterBox({ media: ctx.media, poster: ctx.poster, width: '100%', height: '100%', pos: frame(w, h), id: 'ar-pv' })}</div>`;
  } else if (mode === 'dual') {
    const w = P ? CW / 2 - 16 : 440, h = P ? 460 : 560; const y = P ? B - h : T + 80;
    presBox = { x: P ? X : W - S.side - w * 2 - 24, y, w: w * 2 + 24, h };
    if (!P) box.w = CW - w * 2 - 80; else box.h = CH - h - 28;
    pres = `<div id="ar-pres" style="position:absolute;left:${presBox.x}px;top:${y}px;width:${presBox.w}px;height:${h}px;display:flex;gap:24px;opacity:0">
      <div class="lm-card" style="flex:1;border-radius:28px;overflow:hidden;position:relative">${presenterBox({ media: ctx.media, poster: ctx.poster, width: '100%', height: '100%', pos: frame(w, h), id: 'ar-pv' })}</div>
      <div class="lm-card" style="flex:1;border-radius:28px;overflow:hidden;position:relative;background:linear-gradient(135deg,var(--surface),var(--surface-2))"><div style="position:absolute;inset:0;display:grid;place-items:center;color:var(--muted);font-size:26px">${esc(o.guestLabel || '嘉宾')}</div></div></div>`;
  } else if (mode === 'split') {
    const w = Math.round(W * 0.46); presBox = { x: W - w, y: 0, w, h: H };
    box.x = X; box.w = W - w - X - 56;
    pres = `<div class="ar-pres" id="ar-pres" style="position:absolute;left:${presBox.x}px;top:0;width:${w}px;height:${H}px;overflow:hidden">${presenterBox({ media: ctx.media, poster: ctx.poster, width: '100%', height: '100%', pos: frame(w, H), id: 'ar-pv' })}</div>`;
  }
  if (mode === 'split' || mode === 'left-strip' || mode === 'right-strip') pres = pres.replace('class="ar-pres"', 'class="ar-pres" data-no-autocentre="1"');
  return { W, H, P, S, T, B, X, CW, CH, box, mode, pres, presBox };
}

// 把内容包进 cm-content 的容器；带口播窗时整个根节点声明 noAutocentre，由这里排好版
export function wrap(ctx, L, inner, css, js, duration, extra = {}) {
  const rootStyle = L.mode === 'none' ? '' : `position:absolute;inset:0;`;
  return {
    duration,
    noAutocentre: L.mode !== 'none',
    html: `<div class="ar-root lm-root" style="${rootStyle}">${L.pres}${L.mode === 'none' ? inner : `<div id="ar-content" style="position:absolute;left:${L.box.x}px;top:${L.box.y}px;width:${L.box.w}px;height:${L.box.h}px">${inner}</div>`}</div>`,
    css: `${lmCSS(ctx.theme || {})}${css}`,
    js: `${L.mode === 'none' ? '' : `tl.fromTo('#ar-pres',{opacity:0,scale:.94,y:${L.P ? 30 : 0}},{opacity:1,scale:1,y:0,duration:.7,ease:'expo.out'},0.05);`}${js}`,
    ...extra,
  };
}

// 标题块：kicker（小标）+ 标题（最后 N 字强调）+ 可选副行
export function header(o, { size, cls = '' } = {}) {
  const d = o.data || {};
  const fz = size || (o.P ? 54 : 64);
  const parts = [];
  if (d.kicker) parts.push(`<div class="ar-kicker ${cls}" style="opacity:0">${esc(d.kicker)}</div>`);
  if (d.title) parts.push(`<h1 class="lm-h1 ar-title ${cls}" id="ar-title" style="font-size:${fz}px;opacity:0">${lmWords(d.title, { cls: 'lm-w ar-w', accentLast: o.accentLast ?? 2 })}</h1>`);
  if (d.sub) parts.push(`<p class="ar-sub ${cls}" id="ar-sub" style="opacity:0">${esc(d.sub)}</p>`);
  return parts.join('');
}
export const headerJS = (at = 0.1) => `tl.fromTo('#ar-title',{opacity:0,y:22,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.6,ease:'expo.out',clearProps:'filter'},${at});tl.fromTo('.ar-kicker',{opacity:0,y:10},{opacity:1,y:0,duration:.4},${at});tl.fromTo('#ar-sub',{opacity:0,y:12},{opacity:1,y:0,duration:.45},${(at + 0.18).toFixed(2)});`;

export const baseCSS = (o) => `
.ar-root{font-family:"Inter",-apple-system,"PingFang SC","Noto Sans SC",sans-serif;color:var(--canvas-ink);}
.ar-title{margin:0;line-height:1.05;letter-spacing:-.03em;color:var(--canvas-ink);text-wrap:balance;}
.ar-kicker{font:700 ${o.P ? 20 : 22}px/1.2 var(--mono);text-transform:uppercase;letter-spacing:.12em;color:var(--accent);margin-bottom:12px;}
.ar-sub{margin:14px 0 0;font-size:${o.P ? 30 : 32}px;line-height:1.35;color:var(--muted);text-wrap:balance;}
.ar-panel{background:var(--lm-panel-bg);border:var(--lm-panel-border);border-radius:var(--lm-panel-radius,24px);box-shadow:var(--lm-panel-shadow);backdrop-filter:blur(var(--lm-blur));-webkit-backdrop-filter:blur(var(--lm-blur));color:var(--ink);}
.ar-card{background:var(--lm-card-bg);border:var(--lm-panel-border);border-radius:var(--lm-card-radius,20px);box-shadow:var(--lm-card-shadow);color:var(--ink);}
.ar-num{font-variant-numeric:tabular-nums;letter-spacing:-.03em;font-weight:650;line-height:1;}
.ar-tag{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-size:22px;font-weight:700;}
.ar-foot{font-size:${o.P ? 22 : 24}px;color:var(--muted);}
.ar-card .ar-foot,.ar-panel .ar-foot{color:color-mix(in srgb,var(--muted) 40%,var(--ink));}
`;
