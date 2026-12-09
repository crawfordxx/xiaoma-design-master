import { lmCSS, lmWords, esc } from './_lm-kit.mjs';

export const meta = {
  zh: '堆叠份额变化柱',
  category: '图表数据',
  beats: ['chart', 'number'],
  description: '堆叠柱逐期出现，份额在两方之间转移，差值被标出。',
  id: 'chart-stacked-share-shift',
  nameEn: 'Share Shift Stacked Columns',
  group: 'data',
  duration: 7.0,
  defaultStyle: 'frosted-white',
  needsPresenter: false,
};

export const defaults = {
  title: '全球芯片份额',
  series: [
    { name: '美国', color: '#3b82f6' },
    { name: '日本', color: '#ef4444' },
    { name: '韩国', color: '#f59e0b' },
    { name: '其他', color: '#94a3b8' },
  ],
  years: [
    { y: '1978', v: [70, 24, 0, 6] },
    { y: '1984', v: [40, 54, 1, 5] },
    { y: '1990', v: [18, 68, 10, 4] },
    { y: '1996', v: [18, 45, 31, 6] },
    { y: '2002', v: [23, 21, 44, 12] },
    { y: '2008', v: [17, 16, 51, 16] },
    { y: '2016', v: [21, 1, 74, 4] },
    { y: '2024', v: [22, 1, 71, 6] },
  ],
  callout: { series: 2, label: '韩国' },
};

export default function build({ data: raw = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isDarkSurface = theme.mode === 'dark' || theme.id === 'studio-silver-noir';
  const isInk = theme.surfaceMode === 'ink-border';
  const boxW = W - S.side * 2;
  const boxH = H - S.top - S.bottom;

  const series = (Array.isArray(d.series) && d.series.length ? d.series : defaults.series).slice(0, 4);
  const years = (Array.isArray(d.years) && d.years.length ? d.years : defaults.years).slice(0, 8);
  const co = d.callout || defaults.callout;
  const coIdx = Number.isInteger(co.series) && co.series >= 0 && co.series < series.length ? co.series : Math.min(2, series.length - 1);

  // Monochromatic tonal ramp: leader series uses --accent; sibling series use calibrated neutral/tonal steps.
  const otherTones = isDarkSurface
    ? ['rgba(255,255,255,0.28)', 'rgba(255,255,255,0.16)', 'rgba(255,255,255,0.08)']
    : isInk
      ? ['#525252', '#9a9a9a', '#d4d4d4']
      : ['color-mix(in srgb,var(--accent) 42%,var(--lm-panel-bg))', 'color-mix(in srgb,var(--accent) 22%,var(--lm-panel-bg))', 'var(--lm-ib-bg)'];
  const otherInks = isDarkSurface
    ? ['#ffffff', 'rgba(255,255,255,0.88)', 'rgba(255,255,255,0.78)']
    : isInk
      ? ['#ffffff', '#0a0a0a', '#0a0a0a']
      : ['var(--ink)', 'var(--ink)', 'var(--lm-muted)'];

  let oi = 0;
  const palette = series.map((_, si) => {
    if (si === coIdx) return { bg: 'var(--accent)', fg: 'var(--accent-ink)' };
    const k = oi++;
    return { bg: otherTones[k % otherTones.length], fg: otherInks[k % otherInks.length] };
  });

  const panelPadX = P ? 24 : 38;
  const panelPadTop = P ? 28 : 30;
  const panelPadBot = P ? 24 : 26;
  const innerW = boxW - panelPadX * 2;
  const coW = P ? 0 : 284;
  const chartW = innerW - coW;
  const plotH = P ? 560 : Math.min(480, boxH - 280);
  const slot = chartW / years.length;
  const barW = Math.round(slot * (P ? 0.72 : 0.68));
  const last = years.length - 1;
  const sum = v => (Array.isArray(v) ? v.reduce((a, b) => a + (Number(b) || 0), 0) : 0) || 100;
  const lastVal = Math.round(((Number(years[last]?.v?.[coIdx]) || 0) / sum(years[last]?.v)) * 100);

  const colHTML = years.map((row, ci) => {
    let acc = 0;
    const t = sum(row.v);
    const x = Math.round(ci * slot + (slot - barW) / 2);
    const segs = (row.v || []).map((rawVal, si) => {
      const val = Math.max(0, Number(rawVal) || 0);
      const h = (val / t) * plotH;
      const y = plotH - acc - h;
      acc += h;
      if (h < 1.5) return '';
      const pct = Math.round((val / t) * 100);
      const showPct = val / t >= 0.34 && h > 54;
      const pal = palette[si] || palette[palette.length - 1];
      return `<div class="sc-seg${si === coIdx ? ' is-lead' : ''}" style="top:${y.toFixed(1)}px;height:${h.toFixed(1)}px;background:${pal.bg};color:${pal.fg};">${showPct ? `<b class="lm-num sc-pct">${pct}%</b>` : ''}</div>`;
    }).join('');
    return `
      <div class="sc-col${ci === last ? ' is-last' : ''}" id="sc-c-${ci}" style="left:${x}px;width:${barW}px;height:${plotH}px;">${segs}</div>
      <span class="lm-num sc-year" style="left:${x}px;width:${barW}px;top:${plotH + 14}px;">${e(P ? "'" + String(row.y).slice(-2) : row.y)}</span>`;
  }).join('');

  const lv = years[last]?.v || [];
  const lt = sum(lv);
  const below = (lv.slice(0, coIdx).reduce((a, b) => a + (Number(b) || 0), 0) / lt) * plotH;
  const coY = Math.max(70, Math.min(plotH - 96, plotH - below - ((Number(lv[coIdx]) || 0) / lt) * plotH / 2));

  return {
    duration: 7.0,
    noAutocentre: true,
    html: `
<div class="lm-root sc-root">
  ${isInk ? '' : '<div class="sc-ambient"><i></i></div>'}
  <div class="sc-head">
    <h1 class="lm-h1 sc-title">${lmWords(d.title || defaults.title, { cls: 'lm-w sc-w', accentLast: 2 })}</h1>
    <div class="sc-legend">
      ${series.map((s, si) => `<span class="lm-pill sc-leg${si === coIdx ? ' is-lead' : ''}"><i style="background:${palette[si].bg};"></i><span>${e(s?.name ?? '')}</span></span>`).join('')}
    </div>
  </div>

  <div class="lm-panel sc-panel" id="sc-panel">
    <div class="sc-chart" style="height:${plotH + 54}px;">
      <i class="sc-base" id="sc-base" style="width:${chartW}px;top:${plotH}px;"></i>
      ${colHTML}
      <div class="lm-card sc-callout" id="sc-co" style="${P ? `right:12px;top:${Math.round(coY - 76)}px;` : `left:${Math.round(chartW + 24)}px;top:${Math.round(coY - 82)}px;`}">
        <span class="sc-co-tag">${e(co.label || series[coIdx]?.name || '')}</span>
        <span class="lm-num sc-co-num">${lastVal}%</span>
        <span class="sc-co-sub">${e(years[last]?.y ?? '')} share</span>
      </div>
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.sc-root{
  position:absolute;left:${S.side}px;top:${S.top}px;width:${boxW}px;height:${boxH}px;
  display:flex;flex-direction:column;justify-content:center;gap:${P ? 32 : 26}px;
}
.sc-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.sc-ambient i{
  position:absolute;left:50%;top:55%;transform:translate(-50%,-50%);
  width:1080px;height:600px;border-radius:50%;filter:blur(92px);
  background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 18%,transparent),transparent 72%);
}
.sc-head{
  position:relative;z-index:2;
  display:flex;${P ? 'flex-direction:column;align-items:flex-start;gap:20px;' : 'align-items:center;justify-content:space-between;gap:32px;'}
}
.sc-title{margin:0;font-size:${P ? 72 : 76}px;line-height:1.04;color:var(--canvas-ink);}
.sc-legend{display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:none;}
.sc-leg{height:44px;padding:0 16px;font-size:20px;gap:9px;opacity:0;}
.sc-leg i{width:13px;height:13px;border-radius:4px;display:block;border:1px solid var(--lm-line);}

.sc-panel{
  position:relative;z-index:2;
  padding:${panelPadTop}px ${panelPadX}px ${panelPadBot}px;
  overflow:visible;opacity:0;
}
.sc-chart{position:relative;width:100%;}
.sc-base{
  position:absolute;left:0;height:2px;border-radius:2px;
  background:var(--lm-line);transform-origin:0 50%;
}
.sc-col{
  position:absolute;top:0;border-radius:${isInk ? '10px' : '15px'};overflow:hidden;
  transform-origin:50% 100%;
  border:${isInk ? '1.5px solid var(--ink)' : '1px solid var(--lm-line)'};
  box-shadow:0 16px 34px -18px rgba(15,23,42,0.34);
}
.sc-seg{
  position:absolute;left:0;right:0;display:grid;place-items:center;
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.22);
}
.sc-pct{font-size:${P ? 22 : 28}px;font-weight:700;letter-spacing:-0.02em;line-height:1;}
.sc-year{
  position:absolute;text-align:center;font-size:${P ? 22 : 24}px;font-weight:600;
  color:var(--lm-muted);
}
.sc-callout{
  position:absolute;z-index:6;width:${P ? 220 : 252}px;
  display:flex;flex-direction:column;gap:4px;
  padding:${P ? '18px 22px' : '22px 26px'};
  border-radius:${isInk ? '16px' : '24px'};
  border:${isInk ? '2.5px solid var(--ink)' : '1.5px solid color-mix(in srgb,var(--accent) 44%,transparent)'};
  opacity:0;
}
.sc-co-tag{font-size:24px;font-weight:700;color:var(--ink);letter-spacing:-0.015em;}
.sc-co-num{font-size:${P ? 76 : 86}px;font-weight:700;line-height:0.98;color:var(--lm-card-acc,var(--accent));}
.sc-co-sub{font-size:20px;font-weight:600;color:var(--lm-muted);}
`,
    js: `
tl.fromTo('.sc-w',{opacity:0,y:20,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.58,ease:'expo.out',stagger:0.07,clearProps:'filter'},0.05);
tl.fromTo('.sc-leg',{opacity:0,y:12,scale:.92},{opacity:1,y:0,scale:1,duration:.42,ease:'expo.out',stagger:0.06},0.34);
tl.fromTo('#sc-panel',{opacity:0,y:34,scale:.97},{opacity:1,y:0,scale:1,duration:.72,ease:'expo.out'},0.24);
tl.from('#sc-base',{scaleX:0,duration:.64,ease:'expo.out'},0.5);
tl.from('.sc-col',{scaleY:0,duration:.86,ease:'expo.out',stagger:0.12},0.7);
tl.from('.sc-year',{opacity:0,y:10,duration:.38,stagger:0.12},0.88);
tl.from('.sc-pct',{opacity:0,scale:.6,duration:.38,ease:'back.out(2)',stagger:0.1},1.42);
tl.to('.sc-col:not(.is-last)',{opacity:0.70,duration:.5,ease:'power2.out'},3.35);
tl.to('#sc-c-${last}',{scaleX:1.08,duration:.5,ease:'back.out(1.8)'},3.35);
tl.fromTo('#sc-co',{opacity:0,scale:.88,${P ? 'y:28' : 'x:-36'}},{opacity:1,scale:1,x:0,y:0,duration:.62,ease:'expo.out'},3.55);
`,
  };
}
