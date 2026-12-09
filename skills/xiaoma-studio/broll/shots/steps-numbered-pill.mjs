import { lmCSS, lmWords, esc } from './_lm-kit.mjs';
import { presenterBox } from './_visual-kit.mjs';

export const meta = {
  zh: '编号步骤条',
  category: '口播叠加',
  beats: ['steps'],
  description: '口播画面上叠一条带编号的步骤胶囊，讲到哪一步亮到哪一步。',
  id: 'steps-numbered-pill',
  nameEn: 'Numbered Step Pill',
  group: 'flow',
  duration: 6.4,
  defaultStyle: 'pure-bw',
  needsPresenter: true,
};

export const defaults = {
  stepNum: '02',
  calloutText: '打磨视觉',
  subTag: '下一步',
  totalSteps: 4,
};

export default function build({ data: raw = {}, media, poster, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe, frame }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';

  const cur = String(d.stepNum ?? defaults.stepNum).trim().slice(0, 4) || defaults.stepNum;
  const m = cur.match(/^(\D*)(\d+)(\D*)$/);
  const n = m ? parseInt(m[2], 10) : 0;
  const prev = m && n > 1 ? `${m[1]}${String(n - 1).padStart(m[2].length, '0')}${m[3]}` : '';
  const total = Math.min(8, Math.max(0, parseInt(d.totalSteps ?? defaults.totalSteps, 10) || 0));
  const showBar = n >= 1 && total >= n;
  const kick = d.subTag === undefined ? defaults.subTag : String(d.subTag);
  const call = String(d.calloutText || defaults.calloutText);

  const numH = P ? 156 : 164;
  const numW = Math.max(P ? 148 : 162, Math.round(Math.max(cur.length, prev.length) * (P ? 48 : 52) + 52));
  const gapX = P ? 14 : 16;
  const textMax = P ? W - S.side * 2 - numW - gapX : 1040;
  const pres = presenterBox({
    media,
    poster,
    width: '100%',
    height: '100%',
    pos: frame ? frame(W, H) : '50% 28%',
    id: 'nsp-pres',
  });

  return {
    duration: 6.4,
    noAutocentre: true,
    wrapContent: true,
    html: `
<div class="lm-root nsp-root">
  <div class="nsp-bg">${pres}</div>
  <div class="nsp-pill" id="nsp-pill">
    <div class="nsp-num" id="nsp-num">
      <div class="nsp-roll">
        ${prev ? `<span class="lm-num">${e(prev)}</span>` : ''}
        <span class="lm-num">${e(cur)}</span>
      </div>
    </div>
    <div class="lm-panel nsp-text" id="nsp-text">
      ${kick ? `<span class="nsp-kick">${e(kick)}</span>` : ''}
      <span class="nsp-call">${lmWords(call, { cls: 'lm-w nsp-w' })}</span>
      ${showBar ? `<span class="nsp-bar">${Array.from({ length: total }, (_, i) => `<i class="nsp-seg${i > n - 1 ? ' is-todo' : ''}"${i === n - 1 ? ' id="nsp-seg-now"' : ''}><b></b></i>`).join('')}</span>` : ''}
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.nsp-root{position:absolute;inset:0;}
.nsp-bg{position:absolute;inset:0;}
.nsp-bg .bm-presenter{border-radius:0 !important;}
.nsp-pill{
  position:absolute;left:${S.side}px;bottom:${S.bottom + (P ? 10 : 8)}px;z-index:4;
  display:flex;align-items:flex-end;gap:${gapX}px;opacity:0;
}
.nsp-num{
  flex:none;position:relative;width:${numW}px;height:${numH}px;
  border-radius:${isInk ? '18px' : '28px'};
  background:radial-gradient(120% 80% at 20% 0%,rgba(255,255,255,0.28),transparent 58%),var(--accent);
  color:var(--accent-ink);overflow:hidden;
  border:${isInk ? '2.5px solid var(--ink)' : '1px solid rgba(255,255,255,0.28)'};
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.42),0 24px 52px -18px rgba(0,0,0,0.52);
  opacity:0;
}
.nsp-roll{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;}
.nsp-roll span{
  height:${numH}px;display:grid;place-items:center;
  font-size:${P ? 76 : 84}px;font-weight:700 !important;line-height:1;
}

.nsp-text{
  min-height:${numH}px;max-width:${textMax}px;
  display:flex;flex-direction:column;justify-content:center;gap:10px;
  padding:${P ? '20px 30px' : '22px 36px'};
  border-radius:${isInk ? '18px' : '28px'};
}
.nsp-kick{
  font-size:20px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;
  line-height:1;color:var(--lm-muted);opacity:0;
}
.nsp-call{
  font-size:${P ? 46 : 52}px;font-weight:700;letter-spacing:-0.025em;
  line-height:1.08;color:var(--ink);
}
.nsp-bar{display:flex;gap:9px;margin-top:6px;}
.nsp-seg{
  display:block;width:${P ? 46 : 52}px;height:9px;border-radius:999px;
  background:var(--lm-ib-bg);overflow:hidden;opacity:0;
}
.nsp-seg b{
  display:block;width:100%;height:100%;border-radius:inherit;
  background:var(--accent);transform-origin:0 50%;
}
.nsp-seg.is-todo b{display:none;}
`,
    js: `
tl.fromTo('#nsp-pill',{opacity:0,y:42,scale:.95},{opacity:1,y:0,scale:1,duration:.72,ease:'expo.out'},0.26);
tl.fromTo('#nsp-num',{opacity:0,scale:.76},{opacity:1,scale:1,duration:.46,ease:'back.out(2)'},0.36);
tl.fromTo('#nsp-text',{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.66,ease:'expo.out'},0.58);
tl.set('#nsp-text',{clipPath:'none'},1.28);
${kick ? `tl.fromTo('.nsp-kick',{opacity:0,x:-10},{opacity:1,x:0,duration:.44,ease:'expo.out'},0.74);` : ''}
tl.fromTo('.nsp-w',{opacity:0,y:14,filter:'blur(8px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.5,ease:'expo.out',stagger:0.07,clearProps:'filter'},0.82);
${showBar ? `tl.fromTo('.nsp-seg',{opacity:0,scale:.5},{opacity:1,scale:1,duration:.36,ease:'back.out(2)',stagger:0.05},1.18);` : ''}
${prev ? `tl.to('.nsp-roll',{yPercent:-50,duration:.68,ease:'expo.inOut'},2.05);` : ''}
${showBar ? `tl.from('#nsp-seg-now b',{scaleX:0,duration:.68,ease:'expo.inOut'},2.05);` : ''}
tl.fromTo('#nsp-num',{scale:1},{scale:1.06,duration:.16,yoyo:true,repeat:1,ease:'power2.out'},2.58);
`,
  };
}
