import { lmCSS, lmIcon, lmWords, esc, slotMedia } from './_lm-kit.mjs';

export const defaults = {
  title: '每个文件都有归处',
  folders: ['待读', '草稿', '笔记', '调研', '灵感', '归档'],
};

export const meta = {
  zh: '文件夹格子',
  category: '图解步骤证据',
  beats: ['list', 'concept'],
  description: '照片卡片依次归入六格玻璃文件夹，每落一张打一下勾。',
  id: 'cards-folder-grid',
  nameEn: 'Folder Grid Filing',
  group: 'cards',
  duration: 7,
};

export default function build({ data: raw = {}, images = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';
  const boxW = W - S.side * 2;
  const boxH = H - S.top - S.bottom;

  const folders = (Array.isArray(d.folders) && d.folders.length ? d.folders : defaults.folders).slice(0, 6).map(String);
  const title = String(d.title ?? defaults.title);
  const cols = P ? 2 : 3;

  return {
    duration: 7,
    noAutocentre: true,
    html: `
<div class="lm-root fg-root">
  ${isInk ? '' : '<div class="fg-ambient"><i></i></div>'}
  ${title ? `<h1 class="lm-h1 fg-title">${lmWords(title, { cls: 'lm-w fg-w', accentLast: 2 })}</h1>` : ''}

  <div class="fg-grid" style="grid-template-columns:repeat(${cols},1fr);">
    ${folders.map((name, i) => {
      const src = images[`f${i}`] || '';
      return `
    <article class="lm-panel fg-folder" id="fg-f-${i}">
      <div class="fg-media" id="fg-p-${i}">
        ${src ? slotMedia(src, { cls: 'fg-vid', key: `f${i}`, alt: name }) : '<div class="fg-vid fg-fb"></div>'}
        <div class="fg-scrim"></div>
      </div>
      <div class="fg-foot">
        <span class="fg-name">${e(name)}</span>
        <span class="fg-check" id="fg-chk-${i}">${lmIcon('check', { size: 22, stroke: 'var(--accent-ink)', sw: 2.8 })}</span>
      </div>
    </article>`;
    }).join('')}
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.fg-root{
  position:absolute;left:${S.side}px;top:${S.top}px;width:${boxW}px;height:${boxH}px;
  display:flex;flex-direction:column;justify-content:center;gap:${P ? 36 : 32}px;
}
.fg-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.fg-ambient i{position:absolute;left:50%;top:54%;transform:translate(-50%,-50%);width:1080px;height:600px;border-radius:50%;filter:blur(92px);background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 16%,transparent),transparent 72%);}

.fg-title{position:relative;z-index:2;font-size:${P ? 72 : 80}px;line-height:1.05;color:var(--canvas-ink);${P ? 'text-align:center;' : ''}}
.fg-grid{
  position:relative;z-index:2;display:grid;
  gap:${P ? 22 : 24}px;
  height:${P ? 1020 : 620}px;
  grid-auto-rows:1fr;
}
.fg-folder{
  position:relative;padding:12px;display:flex;flex-direction:column;gap:12px;
  overflow:hidden;opacity:0;
}
.fg-media{
  position:relative;flex:1;min-height:0;
  border-radius:${isInk ? '12px' : '18px'};overflow:hidden;background:#0a0e16;
}
.fg-vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;}
.fg-fb{background:linear-gradient(145deg,#1e293b,#0a0e16);}
.fg-scrim{position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(8,10,16,0.34) 100%);pointer-events:none;}
.fg-foot{flex:none;display:flex;align-items:center;justify-content:space-between;padding:2px 10px 4px;}
.fg-name{font-size:${P ? 32 : 34}px;font-weight:700;letter-spacing:-0.025em;color:var(--ink);}
.fg-check{
  flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;
  background:var(--accent);color:var(--accent-ink);opacity:0;transform:scale(0.4);
}
`,
    js: `
tl.fromTo('.fg-w',{opacity:0,y:22,filter:'blur(12px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.62,ease:'expo.out',stagger:0.07,clearProps:'filter'},0.05);
tl.fromTo('.fg-folder',{opacity:0,y:34,scale:.95},{opacity:1,y:0,scale:1,duration:.68,ease:'expo.out',stagger:0.08},0.28);
${folders.map((_, i) => {
  const t = 1.2 + i * 0.34;
  return `tl.fromTo('#fg-p-${i}',{y:-18,scale:1.04},{y:0,scale:1,duration:.45,ease:'expo.out'},${t.toFixed(2)});
tl.to('#fg-chk-${i}',{opacity:1,scale:1,duration:.38,ease:'back.out(2.2)'},${(t + 0.14).toFixed(2)});`;
}).join('\n')}
`,
  };
}
