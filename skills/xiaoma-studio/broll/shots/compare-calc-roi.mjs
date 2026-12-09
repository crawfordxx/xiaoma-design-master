import { lmCSS, lmIcon, esc } from './_lm-kit.mjs';

export const defaults = {
  unitAmount: 240,
  quantity: 5,
  investment: 600,
  currency: '¥',
  labels: ['单价', '数量', '月产值'],
  compareLabels: ['成本', '收益'],
  multipleLabel: '回报',
  conclusion: '两倍回本',
};

export const meta = {
  zh: '算式到回报',
  category: '图表数据',
  beats: ['number', 'contrast'],
  description: '快速乘法滚出总数，成本和收益条对齐后收成一个倍数。',
  id: 'compare-calc-roi',
  nameEn: 'Calculation to Return',
  group: 'comparison',
  duration: 9,
};

const fmtNum = v => Number(v).toLocaleString('en-US', { maximumFractionDigits: Number.isInteger(v) ? 0 : 1 });

export default function build({ data: raw = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';
  const boxW = W - S.side * 2;
  const boxH = H - S.top - S.bottom;

  const pick = (arr, def, n) => Array.from({ length: n }, (_, i) => String(Array.isArray(arr) && arr[i] != null ? arr[i] : def[i]));
  const labels = pick(d.labels, defaults.labels, 3);
  const comp = pick(d.compareLabels, defaults.compareLabels, 2);
  const toNum = (v, fb) => (Number.isFinite(Number(v)) ? Number(v) : fb);
  const unit = toNum(d.unitAmount, defaults.unitAmount);
  const qty = toNum(d.quantity, defaults.quantity);
  const inv = toNum(d.investment, defaults.investment);
  const cur = String(d.currency ?? defaults.currency);
  const multLabel = String(d.multipleLabel ?? defaults.multipleLabel);
  const conclusion = String(d.conclusion ?? '');

  const result = unit * qty;
  const ratio = inv > 0 ? result / inv : 0;
  const max = Math.max(result, inv, 1);
  const money = v => `${e(cur)}${fmtNum(v)}`;

  const gap = P ? 28 : 40;
  const calcRect = P
    ? [0, 0, boxW, Math.round((boxH - gap) * 0.45)]
    : [0, Math.round((boxH - 640) / 2), Math.floor((boxW - gap) * 0.48), Math.min(640, boxH)];
  const retRect = P
    ? [0, calcRect[3] + gap, boxW, boxH - calcRect[3] - gap]
    : [calcRect[2] + gap, Math.round((boxH - 640) / 2), boxW - calcRect[2] - gap, Math.min(640, boxH)];

  const startOffset = P
    ? { x: 0, y: Math.round((boxH - calcRect[3]) / 2) }
    : { x: Math.round((boxW - calcRect[2]) / 2), y: 0 };

  const rectCss = ([l, t, w, h]) => `left:${Math.round(l)}px;top:${Math.round(t)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;`;

  const barHtml = (id, lab, val, ratioPct, isVal) => `
    <div class="roi-bar" id="${id}">
      <div class="roi-bar-head">
        <span class="roi-bar-lbl">${e(lab)}</span>
        <b class="lm-num roi-bar-val">${money(val)}</b>
      </div>
      <div class="roi-track">
        <div class="roi-fill${isVal ? ' is-val' : ''}" id="${id}-fill" style="width:${(ratioPct * 100).toFixed(2)}%;"></div>
      </div>
    </div>`;

  return {
    duration: 9,
    noAutocentre: true,
    html: `
<div class="lm-root roi-root">
  ${isInk ? '' : '<div class="roi-ambient"><i></i></div>'}
  <div class="roi-stage">
    <section id="roi-calc" class="lm-panel roi-card" style="${rectCss(calcRect)}">
      <div class="roi-card-top">
        <span class="lm-ib is-acc roi-ib">${lmIcon('sliders', { size: 22, sw: 2.2 })}</span>
        <span class="roi-kicker">算一笔账</span>
      </div>
      <div class="roi-rows">
        <div class="roi-row" id="roi-unit">
          <span>${e(labels[0])}</span>
          <b class="lm-num">${money(unit)}</b>
        </div>
        <div class="roi-row" id="roi-qty">
          <span>${e(labels[1])}</span>
          <b class="lm-num">× ${fmtNum(qty)}</b>
        </div>
      </div>
      <div class="roi-rule" id="roi-rule"></div>
      <div class="roi-ans" id="roi-answer">
        <span>${e(labels[2])}</span>
        <b id="roi-total" class="lm-num roi-total">${money(0)}</b>
      </div>
    </section>

    <section id="roi-ret" class="lm-panel roi-card" style="${rectCss(retRect)}">
      <div class="roi-card-top">
        <span class="lm-ib is-acc roi-ib">${lmIcon('chart', { size: 22, sw: 2.2 })}</span>
        <span class="roi-kicker">回报拆解</span>
      </div>
      <div class="roi-bars">
        ${barHtml('roi-cost', comp[0], inv, inv / max, false)}
        ${barHtml('roi-value', comp[1], result, result / max, true)}
      </div>
      <div class="roi-mult" id="roi-mult">
        <span>${e(multLabel)}</span>
        <b id="roi-multiple" class="lm-num roi-mult-num">0.0×</b>
      </div>
      ${conclusion ? `
      <div class="roi-chip" id="roi-chip">
        ${lmIcon('check', { size: 22, stroke: 'var(--accent-ink)', sw: 2.8 })}
        <span>${e(conclusion)}</span>
      </div>` : ''}
    </section>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.roi-root{position:absolute;left:${S.side}px;top:${S.top}px;width:${boxW}px;height:${boxH}px;}
.roi-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.roi-ambient i{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:1120px;height:620px;border-radius:50%;filter:blur(96px);background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 18%,transparent),transparent 72%);}

.roi-stage{position:relative;z-index:2;width:100%;height:100%;}
.roi-card{
  position:absolute;padding:${P ? '30px 34px' : '40px 44px'};
  display:flex;flex-direction:column;justify-content:space-between;gap:${P ? 22 : 26}px;
  opacity:0;
}
.roi-card-top{display:flex;align-items:center;gap:14px;}
.roi-ib{width:44px;height:44px;border-radius:13px;}
.roi-kicker{font-size:21px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--lm-muted);}

.roi-rows{display:flex;flex-direction:column;gap:${P ? 16 : 22}px;}
.roi-row,.roi-ans{display:flex;align-items:baseline;justify-content:space-between;gap:20px;}
.roi-row span,.roi-ans span,.roi-bar-lbl,.roi-mult span{
  font-size:${P ? 32 : 34}px;font-weight:600;color:var(--lm-muted);white-space:nowrap;
}
.roi-row b{font-size:${P ? 56 : 64}px;font-weight:700 !important;color:var(--ink);white-space:nowrap;}
.roi-rule{height:3px;border-radius:999px;background:var(--lm-line);transform-origin:0 50%;transform:scaleX(0);}
.roi-total{font-size:${P ? 104 : 118}px;font-weight:700 !important;line-height:0.96;color:var(--lm-card-acc,var(--accent));white-space:nowrap;}

.roi-bars{display:flex;flex-direction:column;gap:${P ? 22 : 26}px;}
.roi-bar{display:flex;flex-direction:column;gap:10px;opacity:0;}
.roi-bar-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;}
.roi-bar-val{font-size:${P ? 38 : 42}px;font-weight:700 !important;color:var(--ink);}
.roi-track{height:${P ? 24 : 28}px;border-radius:999px;background:var(--lm-ib-bg);overflow:hidden;}
.roi-fill{height:100%;border-radius:999px;background:var(--lm-t4);transform-origin:0 50%;transform:scaleX(0);}
.roi-fill.is-val{background:var(--accent);}

.roi-mult{
  display:flex;align-items:baseline;justify-content:space-between;gap:20px;
  padding-top:${P ? 18 : 22}px;border-top:1.5px solid var(--lm-line);opacity:0;
}
.roi-mult-num{font-size:${P ? 112 : 128}px;font-weight:700 !important;line-height:0.95;color:var(--ink);}
.roi-chip{
  align-self:flex-start;display:inline-flex;align-items:center;gap:12px;
  padding:14px 28px;border-radius:999px;
  background:var(--accent);color:var(--accent-ink);
  font-size:${P ? 32 : 34}px;font-weight:700;letter-spacing:-0.015em;
  box-shadow:0 14px 32px -12px color-mix(in srgb,var(--accent) 62%,transparent);
  opacity:0;transform:scale(0.6);
}
`,
    js: `
tl.set('#roi-calc',{x:${startOffset.x},y:${startOffset.y}},0);
tl.fromTo('#roi-calc',{opacity:0,scale:.95},{opacity:1,scale:1,duration:.68,ease:'expo.out'},0.10);
tl.fromTo('#roi-unit',{opacity:0,y:14},{opacity:1,y:0,duration:.5,ease:'expo.out'},0.32);
tl.fromTo('#roi-qty',{opacity:0,y:14},{opacity:1,y:0,duration:.5,ease:'expo.out'},0.68);
tl.to('#roi-rule',{scaleX:1,duration:.5,ease:'expo.out'},1.04);
tl.fromTo('#roi-answer',{opacity:0,y:14},{opacity:1,y:0,duration:.5,ease:'expo.out'},1.18);

const roiTot={v:0};
tl.to(roiTot,{v:${result},duration:1.15,ease:'power2.out',onUpdate:()=>{const el=document.getElementById('roi-total');if(el)el.textContent=${JSON.stringify(cur)}+Math.round(roiTot.v).toLocaleString('en-US');}},1.22);

tl.to('#roi-calc',{x:0,y:0,duration:.84,ease:'power3.inOut'},2.62);
tl.fromTo('#roi-ret',{opacity:0,x:${P ? 0 : 40},y:${P ? 40 : 0},scale:.96},{opacity:1,x:0,y:0,scale:1,duration:.72,ease:'expo.out'},3.06);
tl.to('#roi-cost',{opacity:1,duration:.45,ease:'power2.out'},3.42);
tl.to('#roi-cost-fill',{scaleX:1,duration:.68,ease:'expo.out'},3.58);
tl.to('#roi-value',{opacity:1,duration:.45,ease:'power2.out'},3.72);
tl.to('#roi-mult',{opacity:1,duration:.48,ease:'power2.out'},3.90);
tl.to('#roi-value-fill',{scaleX:1,duration:1.35,ease:'power2.inOut'},4.02);

const roiMult={v:0};
tl.to(roiMult,{v:${ratio},duration:1.35,ease:'power2.inOut',onUpdate:()=>{const el=document.getElementById('roi-multiple');if(el)el.textContent=roiMult.v.toFixed(1)+'×';}},4.02);
${conclusion ? `tl.to('#roi-chip',{opacity:1,scale:1,duration:.48,ease:'back.out(2)'},5.52);` : ''}
tl.to({},{duration:.01},8.99);
`,
  };
}
