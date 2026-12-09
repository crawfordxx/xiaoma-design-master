import { lmCSS, lmIcon, lmWords, esc, slotMedia } from './_lm-kit.mjs';

export const meta = {
  zh: '墙面清单字',
  category: '口播叠加',
  beats: ['list', 'steps'],
  description: '镜头拉远，口播旁边的墙面上逐条写出清单并打勾。',
  id: 'type-wall-checklist',
  needsMatte: true,
  nameEn: 'Checklist on the Wall',
  group: 'type',
  duration: 6.8,
};

export const defaults = {
  title: '录制前检查',
  items: ['安静房间', '擦净镜头', '简单提纲', '试录一条'],
  wallRegion: [190, 210, 900, 700],
  presenterRegion: [1140, 0, 780, 1080],
};

const sameArr = (a, b) => Array.isArray(a) && a.length === 4 && a.every((v, i) => v === b[i]);

export default function build({ data: raw = {}, media, poster, images = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, safe, portrait, frame }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';

  const wallSrc = images['wall-plate'] || images.wallPlate || '';
  const items = (Array.isArray(d.items) && d.items.length ? d.items : defaults.items).slice(0, 5).map(String);
  const title = String(d.title ?? defaults.title);

  const sx = W / 1920;
  const sy = H / 1080;
  const custom = (v, def) => (v && !sameArr(v, def) ? [Math.round(v[0] * sx), Math.round(v[1] * sy), Math.round(v[2] * sx), Math.round(v[3] * sy)] : null);

  const defaultPr = P ? [0, Math.round(H * 0.48), W, H - Math.round(H * 0.48)] : [Math.round(W * 0.58), 0, W - Math.round(W * 0.58), H];
  const pr = custom(d.presenterRegion, defaults.presenterRegion) || defaultPr;

  const listBottom = P ? pr[1] - 24 : H - S.bottom;
  const defaultWr = P
    ? [S.side, S.top, W - S.side * 2, Math.max(460, listBottom - S.top)]
    : [S.side, S.top + 16, Math.min(920, pr[0] - S.side - 44), H - S.top - S.bottom - 32];
  const wr = custom(d.wallRegion, defaults.wallRegion) || defaultWr;

  const origin = P ? '50% 70%' : '66% 50%';
  const ox = P ? 0.5 : 0.66;
  const panX = -Math.round(0.22 * (1 - ox) * W);
  const pos = typeof frame === 'function' ? frame(pr[2], pr[3], { x: 0.5, y: P ? 0.36 : 0.44 }) : '50% 34%';

  // CRITICAL: Preserve presenter-matte OR media with ZERO color/desaturation/grayscale filters!
  const personSrc = images['presenter-matte'] || media || '';
  const personHtml = personSrc
    ? `<div id="wall-person" class="wc-person" style="left:${pr[0]}px;top:${pr[1]}px;width:${pr[2]}px;height:${pr[3]}px;"><video id="wall-video" src="${e(personSrc)}" ${poster ? `poster="${e(poster)}"` : ''} muted playsinline loop preload="auto" data-start="0" data-duration="6.8" data-track-index="0" style="object-position:${pos};"></video></div>`
    : (poster
      ? `<div id="wall-person" class="wc-person" style="left:${pr[0]}px;top:${pr[1]}px;width:${pr[2]}px;height:${pr[3]}px;"><img id="wall-video" src="${e(poster)}" alt="Presenter" style="object-position:${pos};" /></div>`
      : '');

  const plateHtml = wallSrc
    ? slotMedia(wallSrc, { cls: 'wc-photo', alt: 'Sunlit wall', key: 'wall-plate' })
    : '<div class="wc-photo wc-fallback"></div>';

  return {
    duration: 6.8,
    noAutocentre: true,
    html: `
<div class="lm-root wc-root">
  <div id="wall-camera" class="wc-camera">
    ${plateHtml}
    <div class="wc-veil"></div>
    ${personHtml}

    <div class="wc-zone" style="left:${wr[0]}px;top:${wr[1]}px;width:${wr[2]}px;height:${wr[3]}px;">
      <section class="lm-panel wc-panel" id="wc-panel">
        ${title ? `<h1 class="lm-h1 wc-title" id="wall-title">${lmWords(title, { cls: 'lm-w wc-w', accentLast: 1 })}</h1>` : ''}
        <div class="wc-rows">
          ${items.map((txt, i) => `
          <div class="wc-row" id="wall-row-${i}">
            <span class="wc-tick" id="wall-tick-${i}">${lmIcon('check', { size: P ? 24 : 26, stroke: 'var(--accent-ink)', sw: 2.8 })}</span>
            <span class="wc-text" id="wall-txt-${i}">${e(txt)}</span>
            <span class="lm-num wc-idx">0${i + 1}</span>
          </div>`).join('')}
        </div>
      </section>
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.wc-root{position:absolute;inset:0;overflow:hidden;}
.wc-camera{position:absolute;inset:0;overflow:hidden;transform-origin:${origin};}
.wc-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${P ? '20% 50%' : '0% 50%'};display:block;}
.wc-fallback{background:radial-gradient(ellipse 64% 70% at 30% 35%,var(--lm-panel-sub-bg) 0%,var(--bg) 100%);}
.wc-veil{position:absolute;inset:0;background:radial-gradient(90% 90% at 28% 48%,rgba(12,16,24,0.08),rgba(12,16,24,0.22));pointer-events:none;}

.wc-person{position:absolute;z-index:3;overflow:hidden;pointer-events:none;}
.wc-person video,.wc-person img{width:100%;height:100%;object-fit:cover;display:block;}

.wc-zone{position:absolute;z-index:4;display:flex;align-items:center;}
.wc-panel{
  width:100%;padding:${P ? '32px 34px' : '40px 44px'};
  display:flex;flex-direction:column;gap:${P ? 22 : 26}px;
  opacity:0;
}
.wc-title{margin:0;font-size:${P ? 58 : 66}px;line-height:1.05;color:var(--ink);}
.wc-rows{display:flex;flex-direction:column;gap:${P ? 14 : 16}px;}
.wc-row{
  display:flex;align-items:center;gap:20px;
  padding:${P ? '16px 20px' : '18px 24px'};
  border-radius:${isInk ? '14px' : '20px'};
  background:var(--lm-panel-sub-bg);border:1px solid var(--lm-line);
}
.wc-tick{
  flex:none;width:${P ? 46 : 50}px;height:${P ? 46 : 50}px;border-radius:50%;
  display:grid;place-items:center;background:var(--accent);color:var(--accent-ink);
  box-shadow:${isInk ? 'none' : '0 10px 24px -10px color-mix(in srgb,var(--accent) 68%,transparent)'};
  opacity:0;transform:scale(0.4);
}
.wc-text{
  flex:1;min-width:0;font-size:${P ? 38 : 42}px;font-weight:700;letter-spacing:-0.025em;
  line-height:1.12;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  clip-path:inset(0 100% 0 0);
}
.wc-idx{font-size:19px;font-weight:700;color:var(--lm-faint);}
`,
    js: `
tl.from('#wall-camera',{x:${panX},scale:1.24,duration:1.08,ease:'power4.inOut'},0.1);
tl.fromTo('#wc-panel',{opacity:0,y:28,scale:0.96},{opacity:1,y:0,scale:1,duration:0.72,ease:'expo.out'},0.72);
${title ? `tl.fromTo('.wc-w',{opacity:0,y:16,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:0.52,ease:'expo.out',stagger:0.08,clearProps:'filter'},0.98);` : ''}
${items.map((_, i) => {
  const t = 1.44 + i * 0.52;
  return `tl.to('#wall-txt-${i}',{clipPath:'inset(0 0% 0 0)',duration:0.52,ease:'power2.out'},${t.toFixed(2)});
tl.to('#wall-tick-${i}',{opacity:1,scale:1,duration:0.4,ease:'back.out(2.2)'},${(t + 0.34).toFixed(2)});`;
}).join('\n')}
`,
  };
}
