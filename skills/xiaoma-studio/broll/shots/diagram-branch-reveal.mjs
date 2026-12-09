import { lmCSS, lmIcon, esc } from './_lm-kit.mjs';

export const defaults = {
  roots: ['一次录制'],
  branches: [
    { label: '长视频' },
    { label: '短视频' },
    { label: '播客' },
    { label: '邮件通讯' },
  ],
  rootShift: true,
  connectorStyle: 'solid',
};

export const meta = {
  zh: '一源多支图',
  category: '图解步骤证据',
  beats: ['concept', 'list'],
  description: '一个源头分出多条支路，连线逐条画出，叶子卡片依次落位。',
  id: 'diagram-branch-reveal',
  nameEn: 'Branch by Branch',
  group: 'diagram',
  duration: 7,
};

const LEAF_ICONS = ['play', 'zap', 'mic', 'message', 'layers'];

export default function build({ data: raw = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const isInk = theme.surfaceMode === 'ink-border';
  const boxW = W - S.side * 2;
  const boxH = H - S.top - S.bottom;

  const rootLabel = String((Array.isArray(d.roots) && d.roots[0]) || defaults.roots[0]);
  const branches = (Array.isArray(d.branches) && d.branches.length ? d.branches : defaults.branches).slice(0, 5).map(b =>
    typeof b === 'string' ? { label: b } : { label: String(b?.label ?? '') }
  );
  const n = branches.length;
  const shift = d.rootShift !== false;
  const isDashed = String(d.connectorStyle || '').toLowerCase() === 'dashed';

  // Exact geometry inside boxW x boxH
  let rootBox, leafBoxes, paths, startX, startY;
  if (!P) {
    const rw = 430, rh = 196;
    const rx = 20, ry = Math.round((boxH - rh) / 2);
    rootBox = { x: rx, y: ry, w: rw, h: rh };
    startX = Math.round((boxW - rw) / 2) - rx;
    startY = 0;

    const lw = 560, lGap = 24;
    const lh = Math.min(122, Math.floor((boxH - 80 - (n - 1) * lGap) / n));
    const totalLH = n * lh + (n - 1) * lGap;
    const lx = boxW - lw - 20;
    const ly0 = Math.round((boxH - totalLH) / 2);

    leafBoxes = branches.map((_, i) => ({ x: lx, y: ly0 + i * (lh + lGap), w: lw, h: lh }));
    const x1 = rx + rw;
    const y1 = ry + rh / 2;
    paths = leafBoxes.map(b => {
      const x2 = b.x;
      const y2 = b.y + b.h / 2;
      const c = (x2 - x1) * 0.52;
      return `M ${x1} ${y1.toFixed(1)} C ${(x1 + c).toFixed(1)} ${y1.toFixed(1)} ${(x2 - c).toFixed(1)} ${y2.toFixed(1)} ${x2} ${y2.toFixed(1)}`;
    });
  } else {
    const rw = boxW, rh = 160, gapRoot = 84, lGap = 24;
    const lh = Math.min(140, Math.floor((boxH - rh - gapRoot - 60 - (n - 1) * lGap) / n));
    const leavesH = n * lh + (n - 1) * lGap;
    const totalH = rh + gapRoot + leavesH;
    const topY = Math.round((boxH - totalH) / 2);
    const rx = 0, ry = topY;
    rootBox = { x: rx, y: ry, w: rw, h: rh };
    startX = 0;
    startY = Math.round((boxH - rh) / 2) - ry;

    const trunkX = 56;
    const lx = 148;
    const lw = boxW - lx;
    const ly0 = ry + rh + gapRoot;
    leafBoxes = branches.map((_, i) => ({
      x: lx,
      y: ly0 + i * (lh + lGap),
      w: lw,
      h: lh,
    }));
    const y1 = ry + rh;
    const cr = 28;
    paths = leafBoxes.map(b => {
      const y2 = b.y + b.h / 2;
      return `M ${trunkX} ${y1} V ${(y2 - cr).toFixed(1)} Q ${trunkX} ${y2.toFixed(1)} ${(trunkX + cr).toFixed(1)} ${y2.toFixed(1)} H ${lx}`;
    });
  }

  return {
    duration: 7,
    noAutocentre: true,
    html: `
<div class="lm-root br-root">
  ${isInk ? '' : '<div class="br-ambient"><i></i></div>'}

  <svg class="br-svg" viewBox="0 0 ${boxW} ${boxH}" aria-hidden="true">
    ${paths.map((p, i) => `
    <path class="br-wire${isDashed ? ' is-dash' : ''}" id="br-wire-${i}" d="${p}" pathLength="1" stroke-dasharray="${isDashed ? '0.04 0.025' : '1'}" stroke-dashoffset="1"/>`).join('')}
  </svg>

  <article class="lm-panel br-source" id="br-source" style="left:${rootBox.x}px;top:${rootBox.y}px;width:${rootBox.w}px;height:${rootBox.h}px;">
    <span class="lm-jewel br-rjewel">${lmIcon('mic', { size: 28, stroke: 'var(--accent-ink)', sw: 2.2 })}</span>
    <div class="br-stxt">
      <span class="br-skick">源头</span>
      <h1 class="lm-h1 br-sname">${e(rootLabel)}</h1>
    </div>
  </article>

  ${branches.map((b, i) => `
  <article class="lm-card br-leaf" id="br-leaf-${i}" style="left:${leafBoxes[i].x}px;top:${leafBoxes[i].y}px;width:${leafBoxes[i].w}px;height:${leafBoxes[i].h}px;">
    <span class="lm-ib is-acc br-licon">${lmIcon(LEAF_ICONS[i % LEAF_ICONS.length], { size: 24, sw: 2.1 })}</span>
    <span class="br-lname">${e(b.label)}</span>
    <span class="br-chk" id="br-chk-${i}">${lmIcon('check', { size: 20, stroke: 'var(--accent-ink)', sw: 2.8 })}</span>
  </article>`).join('')}
</div>`,
    css: `
${lmCSS(theme)}
.br-root{position:absolute;left:${S.side}px;top:${S.top}px;width:${boxW}px;height:${boxH}px;}
.br-ambient{position:absolute;inset:-80px;pointer-events:none;z-index:0;}
.br-ambient i{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:1120px;height:560px;border-radius:50%;filter:blur(92px);background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 16%,transparent),transparent 72%);}

.br-svg{position:absolute;inset:0;width:100%;height:100%;z-index:2;overflow:visible;pointer-events:none;}
.br-wire{fill:none;stroke:var(--accent);stroke-width:4;stroke-linecap:round;opacity:${isDashed ? 0 : 1};}

.br-source{
  position:absolute;z-index:4;padding:28px 32px;
  display:flex;align-items:center;gap:22px;
  border:${isInk ? '2.5px solid var(--ink)' : '2px solid color-mix(in srgb,var(--accent) 52%,transparent)'};
  opacity:0;
}
.br-rjewel{width:66px;height:66px;border-radius:18px;}
.br-stxt{display:flex;flex-direction:column;gap:6px;min-width:0;}
.br-skick{font-size:20px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--lm-card-acc,var(--accent));}
.br-sname{margin:0;font-size:${P ? 46 : 46}px;line-height:1.06;color:var(--ink);white-space:nowrap;}

.br-leaf{
  position:absolute;z-index:3;
  padding:0 26px;
  display:flex;align-items:center;gap:20px;
  opacity:0;
}
.br-licon{width:54px;height:54px;border-radius:15px;}
.br-lname{
  flex:1;min-width:0;
  font-size:${P ? 38 : 38}px;font-weight:700;letter-spacing:-0.02em;color:var(--ink);white-space:nowrap;
}
.br-chk{
  flex:none;
  width:38px;height:38px;border-radius:50%;display:grid;place-items:center;
  background:var(--accent);opacity:0;transform:scale(0.4);
}
`,
    js: `
tl.fromTo('#br-source',{opacity:0,scale:0.92,x:${shift ? startX : 0},y:${shift ? startY : 0}},{opacity:1,scale:1,x:${shift ? startX : 0},y:${shift ? startY : 0},duration:0.65,ease:'expo.out'},0.08);
${shift ? `tl.to('#br-source',{x:0,y:0,duration:0.78,ease:'power3.inOut'},0.92);` : ''}
${branches.map((_, i) => {
  const t = (shift ? 1.58 : 0.95) + i * 0.56;
  return `${isDashed
    ? `tl.to('#br-wire-${i}',{opacity:1,strokeDashoffset:0,duration:0.52,ease:'power2.inOut'},${t.toFixed(2)});`
    : `tl.to('#br-wire-${i}',{strokeDashoffset:0,duration:0.52,ease:'power2.inOut'},${t.toFixed(2)});`}
tl.fromTo('#br-leaf-${i}',{opacity:0,x:28,scale:0.95},{opacity:1,x:0,scale:1,duration:0.5,ease:'expo.out'},${(t + 0.24).toFixed(2)});
tl.to('#br-chk-${i}',{opacity:1,scale:1,duration:0.36,ease:'back.out(2.2)'},${(t + 0.44).toFixed(2)});`;
}).join('\n')}
tl.to({},{duration:0.01},6.99);
`,
  };
}
