import { lmCSS, lmIcon, esc } from './_lm-kit.mjs';

export const defaults = {
  options: ['个人版', '团队版'],
  rows: [
    { dimension: '价格', values: ['¥12/月', '¥48/月'] },
    { dimension: '席位', values: ['只有你', '最多 10 人'] },
    { dimension: '部署', values: ['2 分钟', '1 天'] },
  ],
};

export const meta = {
  zh: '功能对比矩阵',
  category: '图表数据',
  beats: ['contrast', 'list'],
  description: '两个选项并排，逐行给出维度，再同时落下两边的取值。',
  id: 'compare-feature-matrix',
  nameEn: 'Feature Matrix Reveal',
  group: 'comparison',
  duration: 8,
};

const ROW_ICONS = ['sliders', 'layers', 'clock', 'shield'];

export default function build({ data: raw = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';
  const boxW = W - S.side * 2;
  const boxH = H - S.top - S.bottom;

  const opts = [0, 1].map(k => String((Array.isArray(d.options) ? d.options[k] : null) ?? defaults.options[k]));
  const src = Array.isArray(d.rows) && d.rows.length ? d.rows : defaults.rows;
  const rows = src.slice(0, 4).map(r => ({
    dim: String(r?.dimension ?? ''),
    vals: [0, 1].map(k => String(r?.values?.[k] ?? '')),
  }));
  const n = rows.length;
  const cols = P ? 'repeat(2, minmax(0, 1fr))' : '340px repeat(2, minmax(0, 1fr))';
  const step = n > 1 ? Math.min(0.85, 2.55 / (n - 1)) : 0;

  return {
    duration: 8,
    noAutocentre: true,
    html: `
<div class="lm-root fm-root">
  ${isInk ? '' : '<div class="fm-ambient"><i></i></div>'}
  <div class="lm-panel fm-board" id="fm-board">
    <div class="fm-head">
      ${P ? '' : '<div class="fm-corner"><span class="lm-ib is-acc fm-cicon">' + lmIcon('grid', { size: 24, sw: 2 }) + '</span><span class="fm-clabel">对比</span></div>'}
      <div class="fm-opt" id="fm-opt-0">
        <span class="fm-badge">选项 A</span>
        <span class="lm-h1 fm-opt-name">${e(opts[0])}</span>
      </div>
      <div class="fm-opt is-acc" id="fm-opt-1">
        <span class="fm-badge is-acc">选项 B</span>
        <span class="lm-h1 fm-opt-name">${e(opts[1])}</span>
      </div>
    </div>

    <div class="fm-rows">
      ${rows.map((r, i) => `
      <div class="fm-row" id="fm-row-${i}">
        <i class="fm-rule" id="fm-rule-${i}"></i>
        <div class="fm-dim" id="fm-dim-${i}">
          <span class="lm-ib fm-dicon">${lmIcon(ROW_ICONS[i % ROW_ICONS.length], { size: 22, sw: 2 })}</span>
          <span class="fm-dtxt">${e(r.dim)}</span>
        </div>
        <div class="fm-cell" id="fm-cell-${i}-0">
          <span class="lm-num fm-val">${e(r.vals[0])}</span>
        </div>
        <div class="fm-cell is-acc" id="fm-cell-${i}-1">
          <span class="lm-num fm-val is-acc">${e(r.vals[1])}</span>
        </div>
      </div>`).join('')}
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.fm-root{
  position:absolute;left:${S.side}px;top:${S.top}px;width:${boxW}px;height:${boxH}px;
  display:flex;align-items:center;justify-content:center;
}
.fm-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.fm-ambient i{position:absolute;left:58%;top:50%;transform:translate(-50%,-50%);width:1040px;height:560px;border-radius:50%;filter:blur(92px);background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 16%,transparent),transparent 72%);}

.fm-board{
  position:relative;z-index:2;width:100%;
  padding:${P ? '36px 28px 34px' : '44px 48px 40px'};
  display:flex;flex-direction:column;gap:${P ? 22 : 18}px;
  opacity:0;
}
.fm-head{
  display:grid;grid-template-columns:${cols};column-gap:${P ? 20 : 28}px;
  align-items:end;padding-bottom:${P ? 22 : 24}px;
}
.fm-corner{display:flex;align-items:center;gap:14px;padding-bottom:8px;}
.fm-cicon{width:48px;height:48px;border-radius:14px;}
.fm-clabel{font-size:22px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--lm-muted);}

.fm-opt{
  display:flex;flex-direction:column;gap:10px;
  padding:${P ? '22px 22px' : '24px 28px'};
  border-radius:${isInk ? '14px' : '22px'};
  background:var(--lm-panel-sub-bg);border:1px solid var(--lm-line);
  opacity:0;
}
.fm-opt.is-acc{
  background:var(--lm-soft);
  border:${isInk ? '2px solid var(--ink)' : '1.5px solid color-mix(in srgb,var(--accent) 42%,transparent)'};
}
.fm-badge{
  align-self:flex-start;padding:5px 14px;border-radius:999px;
  background:var(--lm-ib-bg);color:var(--lm-muted);
  font-size:18px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;
}
.fm-badge.is-acc{background:var(--accent);color:var(--accent-ink);}
.fm-opt-name{font-size:${P ? 50 : 60}px;line-height:1.05;color:var(--ink);}

.fm-rows{display:flex;flex-direction:column;}
.fm-row{
  position:relative;display:grid;grid-template-columns:${cols};
  column-gap:${P ? 20 : 28}px;align-items:center;
  ${P ? 'padding:28px 0;row-gap:16px;' : `height:${Math.min(148, Math.floor(460 / n))}px;`}
}
.fm-rule{
  position:absolute;left:0;right:0;top:0;height:1.5px;
  background:var(--lm-line);transform-origin:0 50%;transform:scaleX(0);
}
.fm-dim{
  display:flex;align-items:center;gap:16px;opacity:0;
  ${P ? 'grid-column:1 / -1;' : ''}
}
.fm-dicon{width:46px;height:46px;border-radius:13px;}
.fm-dtxt{font-size:${P ? 28 : 30}px;font-weight:700;letter-spacing:-0.015em;color:var(--lm-muted);}

.fm-cell{
  padding:${P ? '18px 22px' : '16px 28px'};border-radius:${isInk ? '12px' : '18px'};
  background:var(--lm-panel-sub-bg);border:1px solid var(--lm-line);
  opacity:0;
}
.fm-cell.is-acc{
  background:var(--lm-soft);
  border-color:${isInk ? 'var(--ink)' : 'color-mix(in srgb,var(--accent) 26%,transparent)'};
}
.fm-val{font-size:${P ? 46 : 52}px;line-height:1.1;color:var(--ink);white-space:nowrap;}
.fm-val.is-acc{color:var(--lm-soft-ink);}
`,
    js: `
tl.fromTo('#fm-board',{opacity:0,y:34,scale:0.96},{opacity:1,y:0,scale:1,duration:0.75,ease:'expo.out'},0.08);
tl.fromTo('.fm-opt',{opacity:0,y:20,scale:0.97},{opacity:1,y:0,scale:1,duration:0.62,ease:'expo.out',stagger:0.14},0.42);
${rows.map((r, i) => {
  const t = 1.05 + i * step;
  return `tl.to('#fm-rule-${i}',{scaleX:1,duration:0.62,ease:'expo.out'},${t.toFixed(2)});
tl.fromTo('#fm-dim-${i}',{opacity:0,x:-24},{opacity:1,x:0,duration:0.52,ease:'expo.out'},${(t + 0.06).toFixed(2)});
tl.fromTo('#fm-cell-${i}-0',{opacity:0,y:16,scale:0.96},{opacity:1,y:0,scale:1,duration:0.52,ease:'expo.out'},${(t + 0.24).toFixed(2)});
tl.fromTo('#fm-cell-${i}-1',{opacity:0,y:16,scale:0.96},{opacity:1,y:0,scale:1,duration:0.52,ease:'expo.out'},${(t + 0.42).toFixed(2)});`;
}).join('\n')}
tl.fromTo('#fm-opt-1',{scale:1},{scale:1.02,duration:0.24,ease:'power2.out',yoyo:true,repeat:1},${(1.05 + (n - 1) * step + 0.95).toFixed(2)});
tl.to({},{duration:0.01},7.99);
`,
  };
}
