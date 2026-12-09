// frosted architectural-grid dock sliding up below, racing two tonal comparison bars + luminous delta badge.
import { lmCSS, lmWords, esc } from './_lm-kit.mjs';
import { presenterBox } from './_visual-kit.mjs';

export const meta = {
  zh: '双栏数据坞条',
  category: '口播叠加',
  beats: ['presenter', 'contrast', 'number'],
  description: '口播两侧各停一条数据坞，数字滚动，左右对比。',
  id: 'overlay-dock-dual-bars',
  nameEn: 'Presenter Grid Dock Bars',
  group: 'overlay',
  duration: 6.2,
  defaultStyle: 'frosted-white',
  needsPresenter: true,
};

export const defaults = {
  kicker: '自然流量占比',
  deltaBadge: '高 3.4 倍',
  bars: [
    { label: '人工精编页面', pct: 27.4, display: '27.4%' },
    { label: '纯 AI 页面', pct: 8.1, display: '8.1%' },
  ],
};

function splitNum(raw) {
  const m = String(raw ?? '').match(/^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const n = Number(m[2].replace(/,/g, ''));
  return Number.isFinite(n) ? { pre: m[1], n, post: m[3], dec: (m[2].split('.')[1] || '').length } : null;
}

export default function build({
  data: raw = {},
  esc: e = esc,
  media,
  poster,
  theme = { mode: 'light', surfaceMode: 'glass' },
  width: W = 1920,
  height: H = 1080,
  portrait,
  safe,
  frame,
}) {
  const P = typeof portrait === 'boolean' ? portrait : H > W;
  const sf = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  const d = { ...defaults, ...(raw || {}) };
  const isInk = theme.surfaceMode === 'ink-border' || theme.id === 'pure-bw';
  const isDark = theme.mode === 'dark';

  const bars = (Array.isArray(d.bars) && d.bars.length ? d.bars : defaults.bars).slice(0, 2).map(b => {
    const shown = String(b.display ?? `${b.pct}%`);
    return { label: String(b.label ?? ''), pct: Math.max(0, Number(b.pct) || 0), shown, num: splitNum(shown) };
  });
  const maxPct = Math.max(...bars.map(b => b.pct), 1);

  const dockTop = P ? 990 : 548;
  const pos = frame ? frame(W, H, { y: P ? 0.28 : 0.25 }) : '50% 18%';
  const kicker = String(d.kicker ?? defaults.kicker);
  const delta = String(d.deltaBadge ?? '');

  return {
    duration: 6.2,
    noAutocentre: true,
    wrapContent: true,
    html: `
<div class="lm-root gd-root">
  <div class="gd-bg">
    ${presenterBox({ media, poster, width: '100%', height: '100%', pos, radius: '0px', border: 'none', id: 'gd-pres' })}
    <div class="gd-scrim"></div>
  </div>

  <div class="gd-dock" id="gd-dock">
    <div class="gd-body">
      <div class="gd-head">
        ${kicker ? `<div class="lm-h1 gd-kicker">${lmWords(kicker, { cls: 'lm-w gd-kw', accentLast: 1 })}</div>` : '<i></i>'}
        ${delta ? `<div class="lm-cta gd-delta" id="gd-delta"><span class="lm-num">${e(delta)}</span></div>` : ''}
      </div>

      <div class="gd-rows">
        ${bars.map((b, i) => `
        <div class="gd-row${i === 0 ? ' is-lead' : ''}" id="gd-row-${i}">
          <div class="gd-lbl" id="gd-lbl-${i}">${e(b.label)}</div>
          <div class="gd-track-wrap">
            <div class="gd-rail">
              <div class="gd-bar" id="gd-bar-${i}" style="width:${Math.max(8, Math.round(b.pct / maxPct * 100))}%;"></div>
            </div>
            <div class="lm-num gd-pct" id="gd-pct-${i}">${b.num ? `${e(b.num.pre)}<span id="gd-pv-${i}">${e(b.num.n.toFixed(b.num.dec))}</span>${e(b.num.post)}` : e(b.shown)}</div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>
</div>`,
    css: `
${lmCSS(theme)}
.gd-root{position:absolute;inset:0;overflow:hidden;}
.gd-bg{position:absolute;inset:0;}
.gd-scrim{position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,rgba(6,8,14,0.42) 100%);pointer-events:none;}

.gd-dock{
  position:absolute;left:0;right:0;top:${dockTop}px;bottom:0;z-index:4;
  background-color:${isInk ? '#ffffff' : isDark ? 'rgba(14,17,24,0.88)' : 'rgba(248,250,254,0.9)'};
  background-image:
    linear-gradient(to right,var(--lm-line) 1px,transparent 1px),
    linear-gradient(to bottom,var(--lm-line) 1px,transparent 1px);
  background-size:48px 48px;
  -webkit-backdrop-filter:blur(var(--lm-blur)) saturate(175%);
  backdrop-filter:blur(var(--lm-blur)) saturate(175%);
  border-top:${isInk ? '2.5px solid var(--ink)' : isDark ? '1.5px solid rgba(255,255,255,0.18)' : '1.5px solid rgba(255,255,255,0.92)'};
  box-shadow:${isInk ? '0 -6px 0 var(--ink)' : 'inset 0 1px 0 rgba(255,255,255,0.45),0 -28px 70px -20px rgba(0,0,0,0.42)'};
  color:var(--ink);
}
.gd-body{
  position:absolute;left:${sf.side}px;right:${sf.side}px;top:${P ? 36 : 30}px;bottom:${sf.bottom + 14}px;
  display:flex;flex-direction:column;justify-content:center;gap:${P ? 34 : 26}px;
}

.gd-head{display:flex;align-items:center;justify-content:space-between;gap:20px;}
.gd-kicker{font-size:${P ? 44 : 42}px;line-height:1.1;color:var(--ink);}
.gd-delta{
  flex:none;height:${P ? 56 : 54}px;padding:0 26px;font-size:${P ? 28 : 28}px;opacity:0;
}

.gd-rows{display:flex;flex-direction:column;gap:${P ? 28 : 20}px;}
.gd-row{display:flex;${P ? 'flex-direction:column;gap:12px;' : 'align-items:center;gap:28px;'}}
.gd-lbl{
  ${P ? '' : 'flex:none;width:400px;'}
  font-size:${P ? 34 : 34}px;font-weight:600;letter-spacing:-0.02em;line-height:1.1;
  color:var(--lm-muted);white-space:nowrap;opacity:0;
}
.gd-row.is-lead .gd-lbl{color:var(--ink);}

.gd-track-wrap{flex:1;min-width:0;display:flex;align-items:center;gap:${P ? 20 : 26}px;}
.gd-rail{
  flex:1;min-width:0;height:${P ? 56 : 54}px;border-radius:16px;
  background:var(--lm-ib-bg);
  ${isInk ? 'border:1.5px solid var(--ink);' : 'border:1px solid var(--lm-line);'}
  overflow:hidden;padding:4px;
}
.gd-bar{
  height:100%;border-radius:12px;
  background:var(--lm-t4);
  transform-origin:0 50%;transform:scaleX(0);
}
.gd-row.is-lead .gd-bar{
  background:linear-gradient(90deg,var(--lm-t3),var(--accent));
  box-shadow:0 8px 22px -8px color-mix(in srgb,var(--accent) 68%,transparent);
}

.gd-pct{
  flex:none;min-width:${P ? 168 : 176}px;text-align:right;
  font-size:${P ? 58 : 60}px;line-height:0.95;color:var(--lm-muted);white-space:nowrap;opacity:0;
}
.gd-row.is-lead .gd-pct{color:var(--ink);}
`,
    js: `
tl.from('#gd-dock',{yPercent:100,duration:.72,ease:'expo.out'},0.1);
${kicker ? `tl.fromTo('.gd-kw',{opacity:0,y:16,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.52,stagger:0.07,ease:'expo.out',clearProps:'filter'},0.45);` : ''}

${bars.map((b, i) => {
  const at = 0.72 + i * 0.28;
  const dur = i === 0 ? 1.0 : 0.85;
  return `tl.fromTo('#gd-lbl-${i}',{opacity:0,x:-18},{opacity:1,x:0,duration:.46,ease:'expo.out'},${at.toFixed(2)});
tl.to('#gd-bar-${i}',{scaleX:1,duration:${dur},ease:'expo.out'},${(at + 0.1).toFixed(2)});
tl.fromTo('#gd-pct-${i}',{opacity:0,scale:.82},{opacity:1,scale:1,duration:.42,ease:'back.out(2.0)'},${(at + 0.12).toFixed(2)});
${b.num ? `{const el=document.getElementById('gd-pv-${i}'),o={v:0};if(el){tl.to(o,{v:${b.num.n},duration:${dur},ease:'expo.out',onUpdate(){el.textContent=o.v.toFixed(${b.num.dec});}},${(at + 0.1).toFixed(2)});}}` : ''}`;
}).join('\n')}

${delta ? `tl.fromTo('#gd-delta',{opacity:0,scale:.7,y:8},{opacity:1,scale:1,y:0,duration:.48,ease:'back.out(2.2)'},2.05);` : ''}
`,
  };
}
