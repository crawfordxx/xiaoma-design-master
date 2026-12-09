import { lmCSS, lmIcon, lmWords, esc } from './_lm-kit.mjs';

export const meta = {
  zh: '文案改写卡',
  category: '动态文字',
  beats: ['contrast', 'takeaway'],
  description: '弱句子被划掉缩到顶部，更有力的一句落在新卡片上。',
  id: 'type-copy-correction',
  nameEn: 'Copy Card Correction',
  group: 'type',
  duration: 6.8,
};

export const defaults = {
  before: '多做一点。',
  after: '做完一件有用的事。',
};

export default function build({ data: raw = {}, esc: e = esc, theme = {}, portrait, width: W = 1920, height: H = 1080, safe }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';
  const boxW = W - S.side * 2;
  const boxH = H - S.top - S.bottom;

  const before = String(d.before ?? defaults.before);
  const after = String(d.after ?? defaults.after);

  const cardW = P ? boxW : Math.min(1380, boxW - 60);
  const stripH = P ? 132 : 124;
  const cardH = P ? 330 : 284;
  const gap = P ? 56 : 52;
  const totalH = stripH + gap + cardH;
  const topY = Math.round((boxH - totalH) / 2);
  const cardTop = topY + stripH + gap;
  // Delta from final top strip center down to initial hero reading center
  const startDy = Math.round(cardTop + cardH / 2 - (topY + stripH / 2));
  const startScale = P ? 1.24 : 1.32;

  return {
    duration: 6.8,
    noAutocentre: true,
    html: `
<div class="lm-root cc-root">
  ${isInk ? '' : '<div class="cc-ambient"><i></i></div>'}

  <div class="cc-before-wrap" id="before-move" style="top:${topY}px;height:${stripH}px;">
    <div class="lm-card cc-strip" id="correction-before">
      <h2 class="lm-h1 cc-btxt" data-layout-allow-occlusion>
        <span class="cc-struck">${e(before)}<i class="cc-strike" id="correction-strike"></i></span>
      </h2>
      <span class="cc-badge is-cross" id="correction-cross">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true">
          <path d="M7 7l10 10M17 7L7 17" />
        </svg>
      </span>
    </div>
  </div>

  <div class="cc-after-wrap" style="top:${cardTop}px;width:${cardW}px;min-height:${cardH}px;">
    <div class="lm-panel cc-card" id="correction-after">
      <div class="lm-pill cc-tag">
        <span class="lm-jewel">${lmIcon('sparkle', { size: 18, stroke: 'var(--accent-ink)', sw: 2.3 })}</span>
        <span>改后</span>
      </div>
      <h1 class="lm-h1 cc-atxt">${lmWords(after, { cls: 'lm-w cc-aw', accentLast: 2 })}</h1>
      <span class="cc-badge is-check" id="correction-check">
        ${lmIcon('check', { size: P ? 36 : 38, stroke: 'var(--accent-ink)', sw: 3 })}
      </span>
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.cc-root{
  position:absolute;left:${S.side}px;top:${S.top}px;width:${boxW}px;height:${boxH}px;
  display:flex;justify-content:center;
}
.cc-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.cc-ambient i{
  position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);
  width:1180px;height:620px;border-radius:50%;filter:blur(96px);
  background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 18%,transparent),transparent 72%);
}
.cc-before-wrap{
  position:absolute;left:0;right:0;z-index:3;
  display:flex;align-items:center;justify-content:center;
  transform-origin:50% 50%;
}
.cc-strip{
  position:relative;max-width:${cardW}px;
  padding:${P ? '24px 52px' : '24px 60px'};
  border-radius:${isInk ? '16px' : '26px'};
  opacity:0;
}
.cc-btxt{
  margin:0;font-size:${P ? 56 : 62}px;line-height:1.1;color:var(--ink);
  text-align:center;white-space:nowrap;
}
.cc-struck{position:relative;display:inline-block;}
.cc-strike{
  position:absolute;left:-14px;right:-14px;top:54%;height:6px;border-radius:999px;
  background:var(--accent);transform-origin:0 50%;transform:scaleX(0);
}

.cc-after-wrap{
  position:absolute;left:50%;transform:translateX(-50%);z-index:4;
  display:flex;align-items:stretch;justify-content:center;
}
.cc-card{
  position:relative;width:100%;
  padding:${P ? '46px 44px 52px' : '46px 64px 54px'};
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 22 : 24}px;
  border:${isInk ? '2.5px solid var(--ink)' : '2px solid color-mix(in srgb,var(--accent) 44%,transparent)'};
  box-shadow:${isInk ? '8px 8px 0px var(--ink)' : '0 32px 76px -26px color-mix(in srgb,var(--accent) 36%,transparent), var(--lm-panel-shadow)'};
  overflow:visible;opacity:0;
}
.cc-atxt{
  margin:0;font-size:${P ? 76 : 92}px;line-height:1.06;text-align:center;color:var(--ink);
}

.cc-badge{
  position:absolute;display:grid;place-items:center;border-radius:50%;
  border:${isInk ? '3px solid var(--ink)' : '3px solid rgba(255,255,255,0.85)'};
  opacity:0;transform:scale(0.4);
}
.cc-badge.is-cross{
  right:-22px;top:-22px;width:58px;height:58px;
  background:var(--lm-ib-bg);color:var(--ink);
  box-shadow:var(--lm-card-shadow);
}
.cc-badge.is-check{
  right:-26px;top:-26px;width:${P ? 76 : 82}px;height:${P ? 76 : 82}px;
  background:var(--accent);color:var(--accent-ink);
  box-shadow:${isInk ? '5px 5px 0px var(--ink)' : '0 20px 40px -12px color-mix(in srgb,var(--accent) 72%,transparent)'};
}
`,
    js: `
tl.set('#before-move',{y:${startDy},scale:${startScale}});
tl.fromTo('#correction-before',{opacity:0,y:34,scale:0.94},{opacity:1,y:0,scale:1,duration:0.74,ease:'expo.out'},0.12);
tl.to('#correction-strike',{scaleX:1,duration:0.46,ease:'power2.inOut'},0.96);
tl.to('#correction-cross',{opacity:1,scale:1,duration:0.4,ease:'back.out(2.2)'},1.36);
tl.to('#before-move',{y:0,scale:1,duration:0.74,ease:'power3.inOut'},1.98);
tl.to('#correction-before',{opacity:0.72,duration:0.52,ease:'power2.out'},2.12);
tl.fromTo('#correction-after',{opacity:0,y:44,scale:0.95},{opacity:1,y:0,scale:1,duration:0.8,ease:'expo.out'},2.35);
tl.fromTo('.cc-aw',{opacity:0,y:16,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:0.52,ease:'expo.out',stagger:0.08,clearProps:'filter'},2.62);
tl.to('#correction-check',{opacity:1,scale:1,duration:0.46,ease:'back.out(2.2)'},3.05);
`,
  };
}
