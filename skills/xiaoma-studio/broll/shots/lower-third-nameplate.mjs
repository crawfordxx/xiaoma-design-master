import { lmCSS, lmWords, esc } from './_lm-kit.mjs';
import { presenterBox } from './_visual-kit.mjs';

export const meta = {
  zh: '斜切名牌条',
  category: '口播叠加',
  beats: ['presenter'],
  description: '一块斜切的双色名牌切入画面，带出说话人的名字和身份。',
  id: 'lower-third-nameplate',
  nameEn: 'Angled Nameplate Lower Third',
  group: 'overlay',
  duration: 6.2,
  defaultStyle: 'frosted-white',
  needsPresenter: true,
};

export const defaults = {
  orgTitle: '北风实验室',
  speakerName: '林小马',
  roleSub: '工程负责人',
  locationTag: '访谈',
};

export default function build({ data: raw = {}, esc: e = esc, theme = {}, media, poster, width: W = 1920, height: H = 1080, portrait, safe, frame }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';

  const name = String(d.speakerName || defaults.speakerName);
  const nameBase = P ? 78 : 88;
  const nameSize = Math.round(nameBase * Math.max(0.72, Math.min(1, 12 / Math.max(1, name.length))));
  const loc = d.locationTag || defaults.locationTag;
  const lean = P ? 20 : 24;

  return {
    duration: 6.2,
    noAutocentre: true,
    wrapContent: true,
    html: `
<div class="lm-root an-stage">
  <div class="an-bg">${presenterBox({ media, poster, width: '100%', height: '100%', pos: frame ? frame(W, H) : '50% 30%', id: 'lt-pres' })}</div>
  <div class="an-scrim"></div>

  ${loc ? `<div class="lm-pill an-loc" id="lt-loc"><i class="an-dot"></i><span>${e(loc)}</span></div>` : ''}

  <div class="an-plate" id="lt-plate">
    <i class="an-slash2" id="lt-slash2"></i>
    <i class="an-slash" id="lt-slash"></i>
    <div class="an-tiers">
      <div class="an-org-r" id="lt-org-r">
        <div class="an-org"><span id="lt-org-t">${e(d.orgTitle || defaults.orgTitle)}</span></div>
      </div>
      <div class="an-main-r" id="lt-main-r">
        <div class="lm-panel an-main">
          <span class="lm-h1 an-name">${lmWords(name, { cls: 'lm-w lt-w' })}</span>
          <span class="an-role" id="lt-role">${e(d.roleSub || defaults.roleSub)}</span>
          <i class="an-rail" id="lt-rail"></i>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.an-stage{position:absolute;inset:0;overflow:hidden;background:#0a0c12;}
.an-bg{position:absolute;inset:0;}
.an-bg .bm-presenter{border-radius:0 !important;}
.an-scrim{position:absolute;left:0;right:0;bottom:0;height:44%;background:linear-gradient(0deg,rgba(6,8,14,0.58) 0%,rgba(6,8,14,0.18) 54%,transparent 100%);pointer-events:none;z-index:2;}

.an-loc{
  position:absolute;left:${S.side}px;top:${S.top}px;z-index:4;
  height:52px;padding:0 24px 0 18px;font-size:21px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;
  color:var(--ink);opacity:0;
}
.an-dot{width:11px;height:11px;border-radius:50%;background:var(--accent);box-shadow:0 0 12px var(--accent);display:block;flex:none;}

.an-plate{
  position:absolute;left:${S.side}px;bottom:${S.bottom + 14}px;z-index:4;
  max-width:${W - S.side * 2}px;display:flex;align-items:stretch;
  filter:drop-shadow(0 28px 48px rgba(0,0,0,0.42));
}
.an-slash2{
  flex:none;width:${lean + 8}px;
  background:color-mix(in srgb,var(--accent) 44%,transparent);
  clip-path:polygon(${lean}px 0,100% 0,8px 100%,0 100%);
}
.an-slash{
  flex:none;width:${lean + 18}px;margin-left:${6 - lean}px;
  background:var(--accent);
  clip-path:polygon(${lean}px 0,100% 0,18px 100%,0 100%);
}
.an-tiers{
  position:relative;z-index:1;display:flex;flex-direction:column;align-items:flex-start;
  min-width:0;margin-left:${6 - lean}px;
}
.an-org-r{margin-left:${P ? 16 : 18}px;margin-bottom:8px;}
.an-org{
  padding:${P ? '10px 30px 10px 24px' : '11px 36px 11px 28px'};
  background:var(--accent);color:var(--accent-ink);
  font-size:${P ? 24 : 26}px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;line-height:1.05;white-space:nowrap;
  clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%);
}
.an-main{
  position:relative;display:flex;flex-direction:column;gap:8px;
  padding:${P ? '22px 52px 28px 36px' : '24px 66px 30px 42px'};
  border-radius:${isInk ? '14px' : '22px'};
  clip-path:polygon(18px 0,100% 0,calc(100% - 18px) 100%,0 100%);
}
.an-name{display:block;font-size:${nameSize}px;line-height:0.98;color:var(--ink);white-space:nowrap;}
.an-role{font-size:${P ? 30 : 34}px;font-weight:600;line-height:1.15;letter-spacing:-0.015em;color:var(--lm-muted);white-space:nowrap;}
.an-rail{
  position:absolute;left:0;right:18px;bottom:0;height:6px;
  background:linear-gradient(90deg,var(--accent),color-mix(in srgb,var(--accent) 26%,transparent));
  transform-origin:0 50%;
}
`,
    js: `
${loc ? `tl.fromTo('#lt-loc',{opacity:0,x:-18},{opacity:1,x:0,duration:0.48,ease:'expo.out'},0.1);` : ''}
tl.from('#lt-slash',{scaleY:0,transformOrigin:'50% 100%',duration:0.44,ease:'expo.out'},0.26);
tl.from('#lt-slash2',{scaleY:0,transformOrigin:'50% 0%',duration:0.4,ease:'expo.out'},0.36);
tl.fromTo('#lt-main-r',{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:0.58,ease:'expo.out'},0.38);
tl.fromTo('#lt-org-r',{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:0.48,ease:'expo.out'},0.52);
tl.from('.lt-w',{opacity:0,x:-14,filter:'blur(10px)',duration:0.54,ease:'expo.out',stagger:0.08,clearProps:'filter'},0.58);
tl.from('#lt-org-t',{x:-16,opacity:0,duration:0.4,ease:'power2.out'},0.66);
tl.from('#lt-role',{opacity:0,x:-14,duration:0.46,ease:'expo.out'},0.84);
tl.from('#lt-rail',{scaleX:0,duration:0.56,ease:'expo.out'},0.94);
${loc ? `tl.to('.an-dot',{opacity:0.3,duration:0.5,yoyo:true,repeat:6,ease:'sine.inOut'},1.35);` : ''}
`,
  };
}
