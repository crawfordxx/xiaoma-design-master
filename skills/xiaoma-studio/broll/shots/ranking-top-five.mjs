import { lmCSS, lmBrand, lmWords, esc } from './_lm-kit.mjs';
import { presenterBox } from './_visual-kit.mjs';

export const meta = {
  zh: '五强榜单卡',
  category: '口播叠加',
  beats: ['ranking', 'list'],
  description: '口播窗旁边一张排行榜卡：名次、图标、数值条依次落下，第一名被高亮圈出。',
  id: 'ranking-top-five',
  nameEn: 'Top Five Logo Leaderboard',
  group: 'cards',
  duration: 6.8,
  defaultStyle: 'frosted-white',
  needsPresenter: true,
};

export const defaults = {
  title: '营收前五',
  items: [
    { rank: '1', name: '星河科技', brand: 'rocket', value: '¥4120亿' },
    { rank: '2', name: '云帆半导体', brand: 'cpu', value: '¥2880亿' },
    { rank: '3', name: '北极搜索', brand: 'globe', value: '¥1960亿' },
    { rank: '4', name: '远山云', brand: 'layers', value: '¥1540亿' },
    { rank: '5', name: '新言智能', brand: 'sparkle', value: '¥970亿' },
  ],
};

const FALLBACK_BRANDS = ['rocket', 'cpu', 'globe', 'layers', 'sparkle'];
const num = v => { const m = String(v ?? '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/); return m ? Number(m[0]) : NaN; };

export default function build({ data: raw = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe, split, media, poster, frame }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';
  const boxW = W - S.side * 2;
  const boxH = H - S.top - S.bottom;

  const list = Array.isArray(d.items) && d.items.length ? d.items : defaults.items;
  const items = list.slice(0, 5).map((it, i) => ({
    ...(defaults.items[i] || defaults.items[0]),
    ...it,
    brand: it?.brand || FALLBACK_BRANDS[i % FALLBACK_BRANDS.length],
  }));
  const n = items.length;
  const vals = items.map(it => num(it.value));
  const max = Math.max(...vals.filter(Number.isFinite), 0);
  const pct = i => (Number.isFinite(vals[i]) && max > 0 ? Math.max(14, (vals[i] / max) * 100) : 100 - i * (68 / Math.max(1, n - 1)));

  const presW = P ? W : 580;
  const presH = P ? (split?.presenterHeight ?? 920) : boxH;
  const presTop = P ? (split?.presenterTop ?? H - 920) : S.top;
  const cardTop = S.top;
  const cardH = P ? (split ? split.contentBottom - S.top : 808) : boxH;
  const cardLeft = P ? S.side : S.side + presW + 38;
  const cardW = P ? boxW : boxW - presW - 38;
  const pres = presenterBox({ media, poster, width: '100%', height: '100%', pos: frame ? frame(presW, presH) : '50% 28%', radius: '0px', id: 'lb-presenter' });

  return {
    duration: 6.8,
    noAutocentre: true,
    wrapContent: true,
    html: `
<div class="lm-root lb-root">
  <div class="lb-pres" id="lb-pres" style="left:${P ? 0 : S.side}px;top:${presTop}px;width:${presW}px;height:${presH}px;">${pres}</div>
  <div class="lm-panel lb-card" id="lb-card" style="left:${cardLeft}px;top:${cardTop}px;width:${cardW}px;height:${cardH}px;">
    <h1 class="lm-h1 lb-title">${lmWords(d.title || defaults.title, { cls: 'lm-w lb-w', accentLast: 2 })}</h1>
    <div class="lb-list">
      ${items.map((it, i) => `
      <div class="lb-row${i === 0 ? ' is-top' : ''}" id="lb-r-${i}">
        <i class="lb-fill" style="width:${pct(i).toFixed(1)}%"></i>
        ${i === 0 ? '<i class="lb-ring" id="lb-ring"></i>' : ''}
        <span class="lm-num lb-rank">${e(it.rank || String(i + 1))}</span>
        <span class="lm-logo-box lb-logo${i === 0 ? ' is-top' : ''}">${lmBrand(it.brand, { size: P ? 30 : 34, theme, onAccent: i === 0 })}</span>
        <span class="lb-name">${e(it.name || '')}</span>
        <span class="lm-num lb-val">${e(it.value ?? '')}</span>
      </div>`).join('')}
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.lb-root{position:absolute;inset:0;}
.lb-pres{
  position:absolute;overflow:hidden;background:var(--lm-panel-sub-bg);
  ${P ? '' : `border-radius:${isInk ? '20px' : '32px'};border:${isInk ? '2.5px solid var(--ink)' : '1px solid var(--lm-panel-border)'};box-shadow:var(--lm-panel-shadow);`}
  opacity:0;
}
.lb-pres .bm-presenter{border-radius:0 !important;}
.lb-card{
  position:absolute;padding:${P ? '28px 30px' : '38px 42px'};
  display:flex;flex-direction:column;gap:${P ? 22 : 26}px;opacity:0;
}
.lb-title{flex:none;font-size:${P ? 62 : 68}px;line-height:1.05;color:var(--ink);}
.lb-list{flex:1;min-height:0;display:flex;flex-direction:column;gap:${P ? 12 : 14}px;}
.lb-row{
  position:relative;flex:1 1 0;min-height:0;
  display:grid;grid-template-columns:${P ? '42px 58px 1fr auto' : '48px 66px 1fr auto'};
  align-items:center;gap:${P ? 18 : 22}px;
  padding:0 ${P ? 24 : 28}px 0 ${P ? 16 : 20}px;
  border-radius:${isInk ? '14px' : '20px'};
  background:var(--lm-panel-sub-bg);border:1px solid var(--lm-line);
  overflow:hidden;opacity:0;
}
.lb-row>*:not(.lb-fill):not(.lb-ring){position:relative;z-index:2;}
.lb-fill{position:absolute;left:0;top:0;bottom:0;background:var(--lm-soft);border-radius:inherit;transform-origin:0 50%;transform:scaleX(0);}
.lb-row.is-top .lb-fill{background:color-mix(in srgb,var(--accent) 22%,transparent);}
.lb-ring{position:absolute;inset:0;border-radius:inherit;border:3px solid var(--accent);pointer-events:none;opacity:0;z-index:3;}
.lb-rank{font-size:${P ? 28 : 30}px;text-align:center;color:var(--lm-muted);}
.lb-row.is-top .lb-rank{color:var(--accent);}
.lb-logo{width:${P ? 54 : 62}px;height:${P ? 54 : 62}px;border-radius:16px;}
.lb-logo.is-top{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);}
.lb-name{font-size:${P ? 36 : 40}px;font-weight:700;letter-spacing:-0.025em;color:var(--ink);white-space:nowrap;}
.lb-val{font-size:${P ? 34 : 38}px;color:var(--ink);white-space:nowrap;}
`,
    js: `
tl.fromTo('#lb-pres',{opacity:0,${P ? 'y:60' : 'x:-56'}},{opacity:1,x:0,y:0,duration:0.75,ease:'expo.out'},0.05);
tl.fromTo('#lb-card',{opacity:0,y:34,scale:0.97},{opacity:1,y:0,scale:1,duration:0.78,ease:'expo.out'},0.14);
tl.fromTo('.lb-w',{opacity:0,y:18,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:0.56,ease:'expo.out',stagger:0.07,clearProps:'filter'},0.32);
${items.map((_, k) => {
  const i = n - 1 - k;
  const at = 0.85 + k * 0.22;
  return `tl.fromTo('#lb-r-${i}',{opacity:0,x:48},{opacity:1,x:0,duration:0.52,ease:'expo.out'},${at.toFixed(2)});
tl.to('#lb-r-${i} .lb-fill',{scaleX:1,duration:0.78,ease:'expo.out'},${(at + 0.1).toFixed(2)});`;
}).join('\n')}
tl.to('#lb-ring',{opacity:1,duration:0.4,ease:'power2.out'},${(0.85 + (n - 1) * 0.22 + 0.48).toFixed(2)});
tl.fromTo('#lb-r-0',{scale:1},{scale:1.022,duration:0.22,ease:'power2.out',yoyo:true,repeat:1},${(0.85 + (n - 1) * 0.22 + 0.5).toFixed(2)});
`,
  };
}
