import { lmCSS, lmEyebrow, lmWords, esc } from './_lm-kit.mjs';

export const meta = {
  zh: '章节标签堆叠',
  category: '转场章节',
  beats: ['chapter'],
  description: '章节胶囊、大标题、一句副标题在画面中央依次堆叠，开启新段落。',
  id: 'chapter-label-stack',
  nameEn: 'Chapter Label Stack',
  group: 'chapter',
  duration: 6.8,
};

export const defaults = {
  chapter: '第二章',
  title: '快不等于清楚',
  subtitle: '一次小的时间测试',
};

export default function build({ data: raw = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';
  const boxW = W - S.side * 2;
  const boxH = H - S.top - S.bottom;

  const get = k => (d[k] == null ? defaults[k] : String(d[k]).trim());
  const chapter = get('chapter');
  const title = get('title') || defaults.title;
  const sub = get('subtitle');

  const wordCount = Math.max(1, title.split(/\s+/).filter(Boolean).length);
  const tw = 0.56;
  const ruleAt = tw + (wordCount - 1) * 0.1 + 0.42;

  return {
    duration: 6.8,
    noAutocentre: true,
    html: `
<div class="lm-root ls-root">
  ${isInk ? '' : '<div class="ls-ambient"><i></i></div>'}
  <section class="ls-stage">
    <div class="ls-stack">
      ${chapter ? lmEyebrow('book', chapter, 'ls-badge') : ''}
      <h1 id="ls-title" class="lm-h1 ls-title">${lmWords(title, { cls: 'lm-w ls-w', accentLast: 2 })}</h1>
      <i id="ls-rule" class="ls-rule"></i>
      ${sub ? `<p id="ls-sub" class="ls-sub">${e(sub)}</p>` : ''}
    </div>
  </section>
</div>`,
    css: `
${lmCSS(theme)}
.ls-root{position:absolute;left:${S.side}px;top:${S.top}px;width:${boxW}px;height:${boxH}px;overflow:hidden;}
.ls-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.ls-ambient i{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:1080px;height:560px;border-radius:50%;filter:blur(96px);background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 18%,transparent),transparent 72%);}

.ls-stage{position:relative;z-index:2;width:100%;height:100%;display:grid;place-items:center;}
.ls-stack{
  max-width:${P ? 900 : 1420}px;
  display:flex;flex-direction:column;align-items:center;text-align:center;
  gap:${P ? 36 : 36}px;
}
#ls-badge{opacity:0;}
.ls-title{margin:0;font-size:${P ? 102 : 120}px;line-height:1.04;color:var(--canvas-ink);text-wrap:balance;}
.ls-w{opacity:0;}
.ls-rule{
  display:block;width:${P ? 160 : 200}px;height:9px;border-radius:999px;
  background:var(--accent);transform-origin:50% 50%;transform:scaleX(0);
}
.ls-sub{
  margin:0;font-size:${P ? 42 : 46}px;font-weight:600;letter-spacing:-0.015em;line-height:1.2;
  color:color-mix(in srgb,var(--canvas-ink) 78%,transparent);text-wrap:balance;opacity:0;
}
`,
    js: `
${chapter ? `tl.fromTo('#ls-badge',{opacity:0,y:18,scale:.88},{opacity:1,y:0,scale:1,duration:.52,ease:'back.out(1.8)'},0.22);` : ''}
tl.fromTo('.ls-w',{opacity:0,y:24,scale:1.06,filter:'blur(12px)'},{opacity:1,y:0,scale:1,filter:'blur(0px)',duration:.62,ease:'expo.out',stagger:0.1,clearProps:'filter'},${tw.toFixed(2)});
tl.to('#ls-rule',{scaleX:1,duration:.56,ease:'expo.out'},${ruleAt.toFixed(2)});
${sub ? `tl.fromTo('#ls-sub',{opacity:0,y:16,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.58,ease:'expo.out',clearProps:'filter'},${(ruleAt + 0.22).toFixed(2)});` : ''}
tl.to({},{duration:.01},6.79);
`,
  };
}
