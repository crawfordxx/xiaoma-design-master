import { lmCSS, esc } from './_lm-kit.mjs';
import { presenterBox } from './_visual-kit.mjs';

export const meta = {
  zh: '三联玻璃名条',
  category: '口播叠加',
  beats: ['presenter', 'list'],
  description: '口播下方三张玻璃小卡依次滑入：名字、头衔、一句话补充。',
  id: 'lower-third-glass-trio',
  nameEn: 'Glass Lower Third Trio',
  group: 'overlay',
  duration: 6.2,
  defaultStyle: 'frosted-white',
  needsPresenter: true,
};

export const defaults = {
  cards: [
    { icon: 'check', title: '5 项任务', sub: 'AI 已经能做', tone: 'pos' },
    { icon: 'cross', title: '2 项任务', sub: '留给人做', tone: 'neg' },
    { icon: 'shield', title: '真假难辨', sub: '三招识别', tone: 'accent' },
  ],
};

export default function build({ data: raw = {}, esc: e = esc, theme = {}, media, poster, frame, width: W = 1920, height: H = 1080, portrait, safe }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isDarkSurface = theme.mode === 'dark' || theme.id === 'studio-silver-noir';
  const isInk = theme.surfaceMode === 'ink-border';

  const src = Array.isArray(d.cards) && d.cards.length ? d.cards : defaults.cards;
  const cards = src.slice(0, 3).map((c, i) => {
    const o = c && typeof c === 'object' ? c : { title: String(c ?? '') };
    const icn = o.icon || defaults.cards[i % 3].icon;
    return {
      icon: icn,
      tone: o.tone || defaults.cards[i % 3].tone || 'accent',
      title: String(o.title ?? defaults.cards[i % 3].title),
      sub: String(o.sub ?? defaults.cards[i % 3].sub),
    };
  });
  const n = cards.length;
  const gap = P ? 18 : 28;
  const dockW = P ? Math.min(W - S.side * 2, n * 316 + (n - 1) * gap) : Math.min(W - S.side * 2, n * 560 + (n - 1) * gap);

  const drawIcon = type => {
    const a = 'class="lt-dr" pathLength="1" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
    if (type === 'cross') return `<svg viewBox="0 0 32 32" aria-hidden="true"><path ${a} stroke-width="3.2" d="M9.5 9.5 L22.5 22.5"/><path ${a} stroke-width="3.2" d="M22.5 9.5 L9.5 22.5"/></svg>`;
    if (type === 'shield') return `<svg viewBox="0 0 32 32" aria-hidden="true"><path ${a} stroke-width="2.6" d="M16 4.5 L25.5 8.5 V15.5 C25.5 21.8 21.5 25.8 16 28 C10.5 25.8 6.5 21.8 6.5 15.5 V8.5 Z"/><path ${a} stroke-width="2.8" d="M12 16 L14.8 18.8 L20.4 13.2"/></svg>`;
    return `<svg viewBox="0 0 32 32" aria-hidden="true"><path ${a} stroke-width="3.2" d="M7.5 16.8 L13.5 22.8 L24.5 10.5"/></svg>`;
  };

  const pos = typeof frame === 'function' ? frame(W, H, { x: 0.5, y: P ? 0.3 : 0.34 }) : '50% 30%';
  const bg = (media || poster)
    ? presenterBox({ media, poster, width: '100%', height: '100%', pos, id: 'lt-pres' })
    : '<div class="lt-fallback"></div>';

  const icSize = P ? 68 : 78;

  return {
    duration: 6.2,
    noAutocentre: true,
    wrapContent: true,
    html: `
<div class="lm-root lt-root">
  <div class="lt-bg">${bg}</div>
  <div class="lt-scrim" id="lt-scrim"></div>
  <div class="lt-dock">
    ${cards.map((c, i) => {
      const isHero = i === n - 1;
      return `
    <div class="lm-panel lt-card${isHero ? ' is-hero' : ''}" id="lt-c${i}">
      ${isInk ? '' : '<i class="lt-sheen"></i>'}
      <span class="lt-ic${isHero ? ' is-acc' : ''}" id="lt-ic${i}">${drawIcon(c.icon)}</span>
      <span class="lt-txt">
        <span class="lm-h1 lt-title">${e(c.title)}</span>
        ${c.sub ? `<span class="lt-sub">${e(c.sub)}</span>` : ''}
      </span>
    </div>`;
    }).join('')}
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.lt-root{position:absolute;inset:0;overflow:hidden;}
.lt-bg{position:absolute;inset:0;z-index:1;}
.lt-bg .bm-presenter{border-radius:0 !important;}
.lt-fallback{position:absolute;inset:0;background:radial-gradient(64% 64% at 50% 30%,color-mix(in srgb,var(--accent) 18%,var(--bg)),var(--bg) 82%);}
.lt-scrim{position:absolute;left:0;right:0;bottom:0;height:${P ? '36%' : '40%'};background:linear-gradient(180deg,transparent 0%,rgba(6,8,14,0.46) 100%);pointer-events:none;z-index:2;}

.lt-dock{
  position:absolute;left:${Math.round((W - dockW) / 2)}px;width:${dockW}px;bottom:${S.bottom}px;
  display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));gap:${gap}px;z-index:4;
}
.lt-card{
  position:relative;overflow:hidden;
  display:flex;${P ? 'flex-direction:column;align-items:center;text-align:center;gap:14px;padding:24px 16px 26px;' : 'align-items:center;gap:22px;padding:26px 28px;'}
  border-radius:${isInk ? '18px' : '28px'};
  opacity:0;
}
.lt-card.is-hero{
  border:${isInk ? '2.5px solid var(--ink)' : `1.5px solid color-mix(in srgb,var(--accent) ${isDarkSurface ? '52%' : '42%'},transparent)`};
}
.lt-sheen{
  position:absolute;top:-35%;bottom:-35%;left:0;width:36%;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,${isDarkSurface ? '0.16' : '0.42'}),transparent);
  pointer-events:none;
}
.lt-ic{
  position:relative;flex:none;width:${icSize}px;height:${icSize}px;
  border-radius:${P ? 20 : 22}px;display:grid;place-items:center;
  background:var(--lm-soft);color:var(--lm-soft-ink);
  border:${isInk ? '2px solid var(--ink)' : '1px solid color-mix(in srgb,var(--accent) 26%,transparent)'};
  box-shadow:inset 0 1px 0 rgba(255,255,255,${isDarkSurface ? '0.14' : '0.85'});
}
.lt-ic.is-acc{
  background:linear-gradient(145deg,color-mix(in srgb,var(--accent) 62%,#ffffff),var(--accent) 52%,color-mix(in srgb,var(--accent) 80%,#000000));
  color:var(--accent-ink);border-color:transparent;
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.42),0 10px 22px -8px color-mix(in srgb,var(--accent) 65%,transparent);
}
.lt-ic svg{width:56%;height:56%;display:block;}
.lt-dr{stroke-dasharray:1;stroke-dashoffset:1;}

.lt-txt{position:relative;min-width:0;display:flex;flex-direction:column;${P ? 'align-items:center;' : ''}gap:6px;}
.lt-title{font-size:${P ? 46 : 56}px;line-height:1.02;color:var(--ink);white-space:nowrap;}
.lt-sub{font-size:${P ? 25 : 30}px;font-weight:600;line-height:1.18;letter-spacing:-0.015em;color:var(--lm-muted);text-wrap:balance;}
`,
    js: `
tl.from('#lt-scrim',{opacity:0,duration:0.65,ease:'power2.out'},0.05);
tl.fromTo('.lt-card',{opacity:0,y:62,scale:0.94,rotationX:12,transformPerspective:1400,transformOrigin:'50% 100%'},{opacity:1,y:0,scale:1,rotationX:0,duration:0.78,ease:'expo.out',stagger:0.24},0.22);
tl.from('.lt-ic',{opacity:0,scale:0.55,duration:0.46,ease:'back.out(2)',stagger:0.24},0.46);
tl.from('.lt-title',{opacity:0,y:12,filter:'blur(10px)',duration:0.54,ease:'expo.out',stagger:0.24,clearProps:'filter'},0.54);
tl.from('.lt-sub',{opacity:0,y:8,duration:0.48,ease:'power3.out',stagger:0.24},0.72);
${cards.map((_, i) => `tl.to('#lt-c${i} .lt-dr',{strokeDashoffset:0,duration:0.44,ease:'power2.out',stagger:0.14},${(1.38 + i * 0.28).toFixed(2)});`).join('\n')}
${isInk ? '' : `tl.fromTo('.lt-sheen',{xPercent:-180,skewX:-16},{xPercent:340,skewX:-16,duration:0.88,ease:'power1.inOut',stagger:0.16},2.65);`}
`,
  };
}
