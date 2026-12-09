import { lmCSS, lmIcon, lmBrand } from './_lm-kit.mjs';

export const meta = {
  zh: '五机扇形展开',
  category: '产品UI',
  beats: ['product-ui', 'list'],
  description: '五部手机像封面流一样扇形展开，中间一台被推前。',
  id: 'ui-phone-coverflow-fan',
  nameEn: 'Five Phone Fan',
  group: 'ui',
  duration: 6.8,
  defaultStyle: 'frosted-white',
  needsPresenter: false,
};

export const defaults = {
  headline1: '一个助手。',
  headline2: '五份工作。',
  centerTimer: 42,
  phones: [
    { brand: 'book', title: '笔记', status: '已同步' },
    { brand: 'layers', title: '规格', status: '就绪' },
    { brand: 'cpu', title: '编程', status: '直播中', isCenter: true },
    { brand: 'grid', title: '代码', status: '已构建' },
    { brand: 'rocket', title: '部署', status: '上线' },
  ],
};

const BRAND_FALLBACK = ['book', 'layers', 'cpu', 'grid', 'rocket'];

export default function build({ data: d, esc: e, theme, width: W, height: H, portrait, safe }) {
  const P = portrait;
  const raw = (Array.isArray(d.phones) && d.phones.length >= 5) ? d.phones.slice(0, 5) : defaults.phones;
  const phones = raw.map((p, i) => ({ ...p, brand: p.brand || BRAND_FALLBACK[i], isCenter: i === 2 }));
  const boxW = W - safe.side * 2;
  const boxH = H - safe.top - safe.bottom;
  const timerSec = Number.isFinite(+d.centerTimer) ? +d.centerTimer : defaults.centerTimer;

  // Fan geometry
  const cW = P ? 330 : 320;
  const cH = P ? 660 : 620;
  const stageH = P ? 860 : 650;
  const cx = boxW / 2;
  const cy = stageH / 2 + (P ? 20 : 12);

  // Offsets, scales, rotations, z-index for the 5 phones
  const specs = P
    ? [
        { dx: -332, dy: 82, sc: 0.62, rot: -14, ry: 22, z: 1 },
        { dx: -186, dy: 34, sc: 0.78, rot: -7,  ry: 12, z: 2 },
        { dx: 0,    dy: 0,  sc: 0.98, rot: 0,   ry: 0,  z: 5 },
        { dx: 186,  dy: 34, sc: 0.78, rot: 7,   ry: -12, z: 2 },
        { dx: 332,  dy: 82, sc: 0.62, rot: 14,  ry: -22, z: 1 },
      ]
    : [
        { dx: -560, dy: 52, sc: 0.72, rot: -10, ry: 24, z: 1 },
        { dx: -292, dy: 20, sc: 0.86, rot: -5,  ry: 13, z: 2 },
        { dx: 0,    dy: 0,  sc: 1.00, rot: 0,   ry: 0,  z: 5 },
        { dx: 292,  dy: 20, sc: 0.86, rot: 5,   ry: -13, z: 2 },
        { dx: 560,  dy: 52, sc: 0.72, rot: 10,  ry: -24, z: 1 },
      ];

  const isInk = theme.surfaceMode === 'ink-border';
  const oledAcc = isInk ? '#ffffff' : 'var(--accent)';
  const oledInk = isInk ? '#0a0a0a' : 'var(--accent-ink)';
  const bars = [18, 34, 52, 28, 60, 40, 22];

  return {
    duration: 6.8,
    noAutocentre: true,
    html: `
<div class="lm-root fp-root">
  <div class="fp-ambient"><i></i></div>

  <h1 class="lm-h1 fp-head">
    <span>${e(d.headline1 || defaults.headline1)}</span>
    <span class="lm-acc">${e(d.headline2 || defaults.headline2)}</span>
  </h1>

  <div class="fp-stage">
    ${phones.map((p, i) => {
      const s = specs[i];
      const left = Math.round(cx + s.dx - cW / 2);
      const top = Math.round(cy + s.dy - cH / 2);
      return `
      <div class="lm-phone ${p.isCenter ? 'is-titanium' : ''} fp-phone ${p.isCenter ? 'is-center' : 'is-side'}" id="fp-p-${i}" style="left:${left}px;top:${top}px;width:${cW}px;height:${cH}px;z-index:${s.z};">
        <div class="lm-phone-scr fp-scr ${p.isCenter ? 'is-center' : ''}">
          <div class="lm-island"></div>
          ${p.isCenter ? `
          <div class="fp-center-body">
            <div class="fp-hero-logo">${lmBrand(p.brand, { size: 54, theme: { mode: 'dark' } })}</div>
            <div class="fp-hero-ttl">${e(p.title)}</div>
            <div class="fp-wave" id="fp-wave">
              ${bars.map((bh, bi) => `<i class="fp-wb" id="fp-wb-${bi}" style="height:${bh}px;"></i>`).join('')}
            </div>
            <div class="lm-num fp-timer" id="fp-timer">0:00</div>
            <div class="fp-live-pill"><i></i><span>${e(p.status)}</span></div>
          </div>` : `
          <div class="fp-side-body">
            <div class="fp-side-logo">${lmBrand(p.brand, { size: 46, theme: { mode: 'dark' } })}</div>
            <div class="fp-side-ttl">${e(p.title)}</div>
            <div class="fp-done-pill" id="fp-st-${i}">
              ${lmIcon('check', { size: 15, stroke: oledInk, sw: 2.8 })}
              <span>${e(p.status)}</span>
            </div>
          </div>`}
        </div>
      </div>`;
    }).join('')}
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.fp-root{position:absolute;left:${safe.side}px;top:${safe.top}px;width:${boxW}px;height:${boxH}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 36 : 26}px;}
.fp-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.fp-ambient i{position:absolute;left:50%;top:55%;transform:translate(-50%,-50%);width:820px;height:620px;border-radius:50%;filter:blur(75px);background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 18%,transparent),transparent 72%);}

.fp-head{position:relative;z-index:3;font-size:${P ? 76 : 78}px;line-height:1.04;color:var(--canvas-ink);text-align:center;}
.fp-head span{display:inline-block;}

.fp-stage{position:relative;width:100%;height:${stageH}px;perspective:2000px;z-index:2;}
.fp-phone{position:absolute;opacity:0;transform-origin:50% 60%;}
.fp-scr{display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(120% 80% at 50% 18%,#1b2130,#0c0e14 68%);color:#ffffff;}
.fp-scr.is-center{background:radial-gradient(110% 75% at 50% 24%,color-mix(in srgb,var(--accent) 34%,#141824),#090b10 72%);}

.fp-center-body{display:flex;flex-direction:column;align-items:center;gap:22px;padding-top:28px;}
.fp-hero-logo{width:96px;height:96px;border-radius:26px;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.18);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),0 20px 40px -16px rgba(0,0,0,0.6);}
.fp-hero-ttl{font-size:32px;font-weight:600;letter-spacing:-0.025em;color:#ffffff;}
.fp-wave{display:flex;align-items:center;gap:9px;height:66px;}
.fp-wb{width:8px;border-radius:999px;background:${oledAcc};display:block;box-shadow:0 0 14px color-mix(in srgb,${oledAcc} 65%,transparent);}
.fp-timer{font-size:58px;line-height:1;color:#ffffff;}
.fp-live-pill{height:40px;padding:0 18px;border-radius:999px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);display:inline-flex;align-items:center;gap:9px;font-size:19px;font-weight:600;color:#ffffff;}
.fp-live-pill i{width:9px;height:9px;border-radius:50%;background:${oledAcc};display:block;}

.fp-side-body{display:flex;flex-direction:column;align-items:center;gap:24px;padding-top:26px;}
.fp-side-logo{width:86px;height:86px;border-radius:24px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);display:flex;align-items:center;justify-content:center;}
.fp-side-ttl{font-size:30px;font-weight:600;letter-spacing:-0.02em;color:rgba(255,255,255,0.92);}
.fp-done-pill{height:38px;padding:0 16px;border-radius:999px;background:${oledAcc};color:${oledInk};display:inline-flex;align-items:center;gap:7px;font-size:18px;font-weight:600;opacity:0;}
`,
    js: `
tl.fromTo('.fp-head span',{opacity:0,y:24,filter:'blur(12px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.7,ease:'expo.out',stagger:0.12,clearProps:'filter'},0.06);

// Center phone lands first, then flanking phones fan smoothly outward from behind it
tl.fromTo('#fp-p-2',{opacity:0,y:70,scale:.88},{opacity:1,y:0,scale:1,duration:.95,ease:'expo.out'},0.32);
${[1, 3, 0, 4].map((idx, step) => {
  const s = specs[idx];
  const t = 0.72 + step * 0.14;
  return `tl.fromTo('#fp-p-${idx}',{opacity:0,x:${-s.dx * 0.45},y:40,scale:${(s.sc * 0.88).toFixed(2)},rotation:0,rotationY:0},{opacity:1,x:0,y:0,scale:${s.sc},rotation:${s.rot},rotationY:${s.ry},duration:.95,ease:'expo.out'},${t.toFixed(2)});
tl.fromTo('#fp-st-${idx}',{opacity:0,scale:.78,y:8},{opacity:1,scale:1,y:0,duration:.45,ease:'back.out(2.4)'},${(t + 0.65).toFixed(2)});`;
}).join('\n')}

// Subtle alive breathing on center waveform + live timer count
${bars.map((_, bi) => `tl.to('#fp-wb-${bi}',{scaleY:${(0.45 + (bi % 3) * 0.32).toFixed(2)},duration:${(0.32 + (bi % 4) * 0.08).toFixed(2)},yoyo:true,repeat:11,ease:'sine.inOut'},1.0 + ${(bi * 0.06).toFixed(2)});`).join('\n')}
{const o={v:0},el=document.getElementById('fp-timer');tl.to(o,{v:${timerSec},duration:3.6,ease:'power1.out',onUpdate(){const s=Math.round(o.v);if(el)el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}},1.0);}
`,
  };
}
