import { lmCSS, lmBrand } from './_lm-kit.mjs';

export const meta = {
  zh: '四格 KPI 条',
  category: '图表数据',
  beats: ['number'],
  description: '一行四个 KPI 格子，数字各自滚到目标值。',
  id: 'kpi-quad-strip',
  nameEn: 'KPI Quad Strip',
  group: 'data',
  duration: 6.6,
  defaultStyle: 'frosted-white',
  needsPresenter: false,
};

export const defaults = {
  titleLine1: '149 条视频。',
  titleLine2: '四个指标。',
  kpis: [
    { prefix: '', num: '149', unit: '条', desc: '本月更新', brand: 'play' },
    { prefix: '', num: '42', unit: '%', desc: '完播率', brand: 'chart' },
    { prefix: '', num: '28', unit: '%', desc: '互动率', brand: 'message' },
    { prefix: '', num: '16', unit: '%', desc: '转粉率', brand: 'pulse' },
  ],
  sectionTitle: '占比',
  segments: [
    { label: '教程', pct: 42 },
    { label: '评测', pct: 24 },
    { label: 'Vlog', pct: 18 },
    { label: '直播切片', pct: 16 },
  ],
};

const DEFAULT_BRANDS = ['play', 'chart', 'message', 'pulse'];
const SEG_TONES = ['var(--lm-t1)', 'var(--lm-t2)', 'var(--lm-t3)', 'var(--lm-t4)', 'var(--lm-t5)'];

export default function build({ data: d, esc: e, theme, width: W, height: H, portrait, safe }) {
  const P = portrait;
  const rawKpis = (Array.isArray(d.kpis) && d.kpis.length ? d.kpis : defaults.kpis).slice(0, 4);
  const kpis = rawKpis.map((k, i) => ({ ...k, brand: k.brand || DEFAULT_BRANDS[i % DEFAULT_BRANDS.length] }));
  const segs = (Array.isArray(d.segments) && d.segments.length ? d.segments : defaults.segments).slice(0, 5);
  const boxW = W - safe.side * 2;
  const boxH = H - safe.top - safe.bottom;

  const targets = kpis.map(k => {
    const s = String(k.num ?? '').replace(/,/g, '');
    if (!/^\d+(\.\d+)?$/.test(s)) return null;
    return { v: Number(s), dec: (s.split('.')[1] || '').length };
  });
  const zero = t => (t ? (0).toFixed(t.dec) : '');

  return {
    duration: 6.6,
    noAutocentre: true,
    html: `
<div class="lm-root kq-root">
  <div class="kq-ambient"><i></i><i></i></div>

  <h1 class="lm-h1 kq-head">
    <span>${e(d.titleLine1 ?? defaults.titleLine1)}</span>
    <span class="lm-acc">${e(d.titleLine2 ?? defaults.titleLine2)}</span>
  </h1>

  <div class="kq-quad">
    ${kpis.map((k, i) => `
    <div class="lm-card kq-card" id="kq-k-${i}">
      <span class="lm-logo-box kq-logo">${lmBrand(k.brand, { size: 30, theme })}</span>
      <div class="kq-fig">
        <div class="kq-num-row">
          ${k.prefix ? `<span class="lm-num kq-unit">${e(k.prefix)}</span>` : ''}
          <span class="lm-num kq-big" id="kq-n-${i}">${targets[i] ? zero(targets[i]) : e(k.num)}</span>
          ${k.unit ? `<span class="lm-num kq-unit">${e(k.unit)}</span>` : ''}
        </div>
        <div class="kq-desc">${e(k.desc)}</div>
      </div>
      <div class="kq-micro-bar"><i id="kq-mb-${i}" style="background:${SEG_TONES[i]};"></i></div>
    </div>`).join('')}
  </div>

  <div class="lm-panel kq-mix" id="kq-mix">
    <div class="kq-mix-top">
      <div class="kq-legend">
        ${segs.map((s, i) => `
        <span class="kq-leg-item" id="kq-lg-${i}">
          <i style="background:${SEG_TONES[i]};"></i>
          <span>${e(s.label)}</span>
          <b class="lm-num">${Math.round(Number(s.pct) || 0)}%</b>
        </span>`).join('')}
      </div>
    </div>
    <div class="kq-bar-track">
      ${segs.map((s, i) => {
        const pct = Math.max(2, Number(s.pct) || 0);
        return `<i class="kq-seg" id="kq-seg-${i}" style="flex:${pct} 1 0;background:${SEG_TONES[i]};"></i>`;
      }).join('')}
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.kq-root{position:absolute;left:${safe.side}px;top:${safe.top}px;width:${boxW}px;height:${boxH}px;display:flex;flex-direction:column;justify-content:center;gap:${P ? 38 : 34}px;padding:${P ? '0 8px' : '0 44px'};}
.kq-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.kq-ambient i{position:absolute;border-radius:50%;filter:blur(80px);}
.kq-ambient i:nth-child(1){right:60px;top:-40px;width:620px;height:620px;background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 15%,transparent),transparent 72%);}
.kq-ambient i:nth-child(2){left:40px;bottom:-40px;width:540px;height:540px;background:radial-gradient(closest-side,color-mix(in srgb,var(--accent-2) 11%,transparent),transparent 72%);}

.kq-head{position:relative;z-index:2;font-size:${P ? 74 : 76}px;line-height:1.05;color:var(--canvas-ink);${P ? 'text-align:center;' : ''}}
.kq-head span{display:inline-block;}

.kq-quad{position:relative;z-index:2;display:grid;${P ? 'grid-template-columns:1fr 1fr;gap:22px;' : 'grid-template-columns:repeat(4,1fr);gap:24px;'}}
.kq-card{padding:${P ? '32px 28px 28px' : '34px 34px 30px'};display:flex;flex-direction:column;justify-content:space-between;gap:${P ? 28 : 36}px;min-height:${P ? 330 : 340}px;opacity:0;}
.kq-logo{width:54px;height:54px;border-radius:16px;}

.kq-fig{display:flex;flex-direction:column;gap:8px;}
.kq-num-row{display:flex;align-items:baseline;gap:4px;}
.kq-big{font-size:${P ? 102 : 112}px;line-height:0.92;color:var(--ink);}
.kq-unit{font-size:${P ? 46 : 52}px;line-height:1;color:var(--accent);}
.kq-desc{font-size:27px;font-weight:500;letter-spacing:-0.015em;color:var(--lm-muted);}

.kq-micro-bar{height:5px;width:100%;border-radius:999px;background:var(--lm-ib-bg);overflow:hidden;}
.kq-micro-bar i{display:block;width:100%;height:100%;border-radius:999px;transform-origin:0 50%;transform:scaleX(0);}

.kq-mix{position:relative;z-index:2;padding:${P ? '26px 28px 28px' : '26px 34px 30px'};display:flex;flex-direction:column;gap:20px;opacity:0;}
.kq-mix-top{display:flex;align-items:center;justify-content:space-between;}
.kq-legend{display:flex;flex-wrap:wrap;align-items:center;gap:${P ? '12px 26px' : '34px'};}
.kq-leg-item{display:inline-flex;align-items:center;gap:10px;font-size:21px;font-weight:500;color:var(--lm-muted);opacity:0;}
.kq-leg-item i{width:12px;height:12px;border-radius:50%;display:block;flex:none;}
.kq-leg-item b{color:var(--ink);font-size:22px;margin-left:2px;}

.kq-bar-track{height:${P ? 24 : 22}px;width:100%;border-radius:999px;display:flex;gap:5px;overflow:hidden;background:var(--lm-ib-bg);padding:3px;}
.kq-seg{display:block;height:100%;border-radius:999px;transform-origin:0 50%;transform:scaleX(0);}
`,
    js: `
tl.fromTo('.kq-head span',{opacity:0,y:24,filter:'blur(12px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.7,ease:'expo.out',stagger:0.12,clearProps:'filter'},0.08);
tl.fromTo('.kq-card',{opacity:0,y:34,scale:.96},{opacity:1,y:0,scale:1,duration:.78,ease:'expo.out',stagger:0.09},0.42);
const kqT=${JSON.stringify(targets)};
const kqWidths=[1,0.78,0.62,0.48];
kqT.forEach((t,i)=>{
  tl.to('#kq-mb-'+i,{scaleX:kqWidths[i]||0.75,duration:1.1,ease:'expo.out'},0.85+i*0.1);
  if(!t)return;
  const o={v:0};
  tl.to(o,{v:t.v,duration:1.2,ease:'expo.out',onUpdate(){
    const el=document.getElementById('kq-n-'+i);
    if(el)el.textContent=t.dec?o.v.toFixed(t.dec):Math.round(o.v).toLocaleString('en-US');
  }},0.8+i*0.1);
});

tl.fromTo('#kq-mix',{opacity:0,y:28,scale:.98},{opacity:1,y:0,scale:1,duration:.72,ease:'expo.out'},1.95);
tl.to('.kq-seg',{scaleX:1,duration:.76,ease:'expo.out',stagger:0.08},2.28);
tl.fromTo('.kq-leg-item',{opacity:0,y:10},{opacity:1,y:0,duration:.45,ease:'expo.out',stagger:0.07},2.45);
`,
  };
}
