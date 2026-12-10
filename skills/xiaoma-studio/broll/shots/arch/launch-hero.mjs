// 发布片场景（全屏、无口播窗）：
//   stamp      标题压印仪表盘：设备先落定再压暗，巨型 title 带图标盖印在最上层
//   logos      字标墙：logos 6–12 个字标（文字方块，不含真实品牌）网格静静落位，上方 stats 数字跳升作社会证明
//   isometric  斜地立体字：CSS 2D/3D 变换做倾斜地面，立体字平躺其上，旁边嵌产品窗口占位
//   benchmark  笔记本倍数标：device:laptop 播放画面占位，斜置金属倍数标 multiplier 一路跳升
//   cta        巨型光标滑到 cta 按钮上点下去，画面折收成 title + sub 字标卡
//   lockup     字标 + 标语 + 两枚结果标
// data: { title, sub?, cta?, logos?:[{label}], multiplier?:{value, unit}, stats?:[] }
// options: { style, device: dashboard|phone|laptop|none }
//   stats 每项写 { value, unit?, label?, prefix?, digits? } 或字符串（"12万" = 数字 12 + 单位 万）；
//   设备屏幕可放素材：images.screen / images.device / images.footage（图片或视频），没有就画示例界面 / 播放器。
import { layout, wrap, baseCSS, esc, icon, lmIcon, lmWords, num, countUp, macWindow, phoneMockup, slotMedia } from './_layout.mjs';
import { lmBrand, lmCursor } from '../_lm-kit.mjs';

const LOGOS = [{ label: '云帆' }, { label: '北屿' }, { label: '拾光' }, { label: '三行' }, { label: '远山' }, { label: '小满' }, { label: '青梧' }, { label: '白泽' }];
const STATS = [{ value: '12', unit: '万', label: '团队在用' }, { value: '98', unit: '%', label: '好评率' }, { value: '4.9', unit: '分', label: '应用商店评分', digits: 1 }];
const BASE = {
  stamp: { title: '全新一代工作台', sub: '把一天的工作，收进一块屏幕' },
  logos: { title: '他们都在用', logos: LOGOS, stats: STATS },
  isometric: { title: '快，而且清楚', sub: '' },
  benchmark: { multiplier: { value: 12, unit: '倍' }, sub: '渲染速度' },
  cta: { title: '拾光工作台', sub: '把一天的工作，收进一块屏幕', cta: '立即体验' },
  lockup: { title: '拾光工作台', sub: '把一天的工作，收进一块屏幕', stats: [{ value: '12', unit: '万', label: '团队在用' }, { value: '4.9', unit: '分', label: '应用商店评分', digits: 1 }] },
};

const F = n => Number(n.toFixed(2));
// 排版估宽（em）：汉字 1、宽字母 W/M .96、m/w .86、大写 .7、数字 .62、小写 .57、窄标点 .3、空格 .28
const vis = (s, k = 1) => k * [...String(s ?? '')].reduce((a, c) => a + (/[\u2e80-\uffff]/.test(c) ? 1 : /[WM]/.test(c) ? 0.96 : /[mw]/.test(c) ? 0.86 : /[A-Z]/.test(c) ? 0.7 : /\d/.test(c) ? 0.62 : /[.,:;'!|·]/.test(c) ? 0.3 : c === ' ' ? 0.28 : /[a-z]/.test(c) ? 0.57 : 0.72), 0) || 1;
const fitPx = (text, maxW, maxPx, minPx, k = 1) => { let fz = maxPx; while (fz > minPx && vis(text, k) * fz * 1.01 > maxW) fz -= 2; return fz; };
const linesOf = (text, maxW, fs) => Math.max(1, Math.ceil((vis(text) * fs * 1.01) / Math.max(1, maxW)));

function parseStats(raw, n, fallback) {
  const list = (Array.isArray(raw) && raw.length ? raw : (fallback || [])).slice(0, n).map(s => {
    if (s && typeof s === 'object') {
      const rv = String(s.value ?? '');
      return { v: num(rv), raw: rv, unit: String(s.unit ?? ''), label: String(s.label ?? ''), prefix: String(s.prefix ?? ''), digits: Number(s.digits ?? (rv.split('.')[1] || '').length) || 0 };
    }
    const m = String(s ?? '').match(/^\s*([+-]?[\d,]+(?:\.\d+)?)\s*(.*)$/);
    return m ? { v: num(m[1]), raw: m[1], unit: m[2] || '', label: '', prefix: '', digits: (m[1].split('.')[1] || '').length } : { v: NaN, raw: String(s ?? ''), unit: '', label: '', prefix: '', digits: 0 };
  });
  return list.filter(s => s.raw || s.label);
}
const countJS = (s, id, at, dur = 1.2) => (Number.isFinite(s.v) ? countUp(id, s.v, at, { dur, digits: s.digits, prefix: s.prefix }) : '');

const screenSrc = ctx => { const im = ctx.images || {}; return im.screen || im.device || im.footage || ''; };
const mediaFill = src => slotMedia(src, { cls: 'lh-fill', key: 'device-screen', alt: '产品画面', style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block' });

// 播放器占位（笔记本 / 手机屏幕）
function playerBody(fs) {
  const d = fs * 4.6;
  return `<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 18%,color-mix(in srgb,var(--accent) 24%,#11141a),#0b0d12 70%);display:flex;flex-direction:column;justify-content:space-between;padding:${Math.round(fs * 1.3)}px">
    <div style="display:flex;align-items:center;gap:10px;color:#fff;font-size:${fs}px;font-weight:600">${lmIcon('play', { size: fs, stroke: '#fff', sw: 2.4 })}产品演示</div>
    <div style="align-self:center;width:${Math.round(d)}px;height:${Math.round(d)}px;border-radius:50%;background:var(--accent);display:grid;place-items:center;box-shadow:0 0 0 ${Math.round(fs * 0.6)}px color-mix(in srgb,var(--accent) 22%,transparent)">${lmIcon('play', { size: Math.round(fs * 2.2), stroke: 'var(--accent-ink)', sw: 2 })}</div>
    <div style="display:flex;align-items:center;gap:${Math.round(fs * 0.7)}px;color:rgba(255,255,255,.84);font-size:${fs}px"><span class="mono">0:24</span><span style="flex:1;height:8px;border-radius:999px;background:rgba(255,255,255,.22);overflow:hidden"><i style="display:block;width:40%;height:100%;border-radius:999px;background:var(--accent)"></i></span><span class="mono">1:00</span></div>
  </div>`;
}
// 手机 App 占位
function phoneBody(fs) {
  const rows = [['今日待办', '3 项'], ['周报草稿', '已生成'], ['素材库', '12 新增'], ['客户回访', '待开始']];
  return `<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:var(--surface);padding:${Math.round(fs * 0.9)}px 0 0">
    <div style="padding:0 ${fs}px ${Math.round(fs * 0.7)}px;font-size:${Math.round(fs * 1.3)}px;font-weight:800;color:var(--ink);white-space:nowrap">今天有 3 项待办</div>
    ${rows.map(([a, b], i) => `<div style="margin:0 ${Math.round(fs * 0.7)}px ${Math.round(fs * 0.55)}px;padding:${Math.round(fs * 0.6)}px ${Math.round(fs * 0.7)}px;border-radius:14px;background:${i === 0 ? 'var(--accent)' : 'var(--lm-panel-sub-bg)'};color:${i === 0 ? 'var(--accent-ink)' : 'var(--ink)'};display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:${fs}px"><b style="white-space:nowrap">${a}</b><span style="opacity:.75;white-space:nowrap">${b}</span></div>`).join('')}
  </div>`;
}
// 仪表盘占位（示例数据，会被压暗）
function dashBody(iw, ih, fs) {
  const nav = [['grid', '总览'], ['layers', '项目'], ['clock', '日程'], ['book', '文档'], ['message', '团队']];
  const kpis = [['进行中', '24', '个项目'], ['本周完成', '128', '项'], ['平均用时', '3.2', '小时'], ['满意度', '96', '%']];
  const bars = [38, 52, 46, 68, 60, 82, 74, 90, 84, 96, 88, 100];
  const rows = [['官网改版', '进行中', '72%'], ['季度复盘', '已完成', '100%'], ['素材库整理', '进行中', '45%'], ['客户回访', '待开始', '0%']];
  const small = iw < 1000, g = Math.round(fs * 0.8), pad = Math.round(fs * 1.0);
  const sbw = small ? 0 : Math.round(Math.min(260, Math.max(150, iw * 0.16)));
  const tile = `padding:${Math.round(fs * 0.7)}px ${Math.round(fs * 0.8)}px;border-radius:14px;background:var(--lm-panel-sub-bg);border:1px solid var(--lm-line)`;
  return `<div style="position:absolute;inset:0;display:flex">
    ${small ? '' : `<div style="width:${sbw}px;flex:none;border-right:1.5px solid var(--rule);padding:${pad}px ${Math.round(fs * 0.7)}px 0;display:flex;flex-direction:column;gap:${Math.round(fs * 1.05)}px">
      <div style="display:flex;align-items:center;gap:10px;font-weight:800;font-size:${fs + 2}px;color:var(--ink);white-space:nowrap"><span style="width:${fs + 6}px;height:${fs + 6}px;border-radius:8px;background:var(--accent);flex:none"></span>工作台</div>
      ${nav.map(([ic, n], i) => `<div style="display:flex;align-items:center;gap:10px;font-size:${fs}px;font-weight:${i ? 500 : 700};color:${i ? 'var(--muted)' : 'var(--ink)'};white-space:nowrap">${lmIcon(ic, { size: fs, sw: 2 })}${n}</div>`).join('')}
    </div>`}
    <div style="flex:1;min-width:0;padding:${pad}px;display:flex;flex-direction:column;gap:${g}px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><div style="font-size:${Math.round(fs * 1.5)}px;font-weight:800;color:var(--ink)">总览</div><div style="font-size:${fs}px;color:var(--muted);white-space:nowrap">本周 · 示例数据</div></div>
      <div style="display:grid;grid-template-columns:repeat(${small ? 2 : 4},1fr);gap:${g}px">${kpis.map(([l, v, u]) => `<div style="${tile}"><div style="font-size:${fs}px;color:var(--muted);white-space:nowrap">${l}</div><div class="ar-num" style="margin-top:6px;font-size:${Math.round(fs * 1.9)}px;color:var(--ink);white-space:nowrap">${v}<span style="font-size:${fs}px;font-weight:600;color:var(--muted)"> ${u}</span></div></div>`).join('')}</div>
      <div style="flex:1;min-height:0;display:flex;flex-direction:${small ? 'column' : 'row'};gap:${g}px">
        <div style="${small ? `height:${Math.round(ih * 0.26)}px;` : 'flex:1.5;'}${tile};display:flex;flex-direction:column"><div style="font-size:${fs}px;color:var(--muted)">每日完成量</div><div class="lh-bars" style="flex:1;display:flex;align-items:flex-end;gap:8px;padding-top:10px">${bars.map((b, i) => `<i style="flex:1;height:${b}%;background:${i === bars.length - 1 ? 'var(--accent)' : 'color-mix(in srgb,var(--accent) 30%,transparent)'};border-radius:6px 6px 0 0;transform-origin:50% 100%;transform:scaleY(0)"></i>`).join('')}</div></div>
        <div style="flex:1;${tile};display:flex;flex-direction:column;gap:${g}px"><div style="font-size:${fs}px;color:var(--muted)">近期任务</div>${rows.map(r => `<div style="display:flex;align-items:center;gap:12px;font-size:${fs}px;color:var(--ink)"><span style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r[0]}</span><span style="color:var(--muted);white-space:nowrap">${r[1]}</span><b class="ar-num">${r[2]}</b></div>`).join('')}</div>
      </div>
    </div>
  </div>`;
}

// 设备外壳：根节点 id="lh-dev"，初始 opacity:0（show=true 时直接显示，交给外层做入场）
function deviceHTML(ctx, kind, r, { id = 'lh-dev', show = false, body } = {}) {
  const { x, y, w, h } = r, src = screenSrc(ctx), fs = w >= 1400 ? 24 : 22;
  const base = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${show ? '' : 'opacity:0;'}transform-origin:50% 60%`;
  if (kind === 'phone') {
    const inner = src ? mediaFill(src) : (body === 'player' ? playerBody(fs) : phoneBody(fs));
    return `<div id="${id}" style="${base}">${phoneMockup({ id: id + '-ph', body: inner, width: '100%', height: '100%' })}</div>`;
  }
  if (kind === 'laptop') {
    const sw = Math.round(w / 1.2), sh = Math.round(sw * 0.625), bh = 22, bz = 14;
    return `<div id="${id}" style="${base}">
      <div style="position:relative;margin:0 auto;width:${sw}px;height:${sh}px;border-radius:${bz + 8}px ${bz + 8}px 0 0;background:linear-gradient(160deg,#3a3e46,#14161b 60%);padding:${bz}px;border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)">
        <div style="position:relative;width:100%;height:100%;border-radius:8px;overflow:hidden;background:#0b0d12">${src ? mediaFill(src) : playerBody(fs)}</div>
        <i style="position:absolute;left:50%;top:5px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:#2a2d34"></i>
      </div>
      <div style="position:relative;width:${w}px;height:${bh}px;border-radius:4px 4px 18px 18px;background:linear-gradient(180deg,#eceef1,#b4b9c2 55%,#8d939d);box-shadow:0 18px 40px -12px rgba(0,0,0,.45)"><i style="position:absolute;left:50%;top:0;width:${Math.round(w * 0.13)}px;height:8px;margin-left:${-Math.round(w * 0.065)}px;border-radius:0 0 10px 10px;background:rgba(0,0,0,.16)"></i></div>
    </div>`;
  }
  const inner = src ? mediaFill(src) : (body === 'player' ? playerBody(fs) : dashBody(w, h - 52, fs));
  return `<div id="${id}" style="${base}">${macWindow({ id: id + '-win', url: 'workspace.local/overview', body: inner, width: '100%', height: '100%' })}</div>`;
}

const statHTML = (s, i, nf, lf, idp) => {
  const ufs = Math.round(nf * 0.42);
  return `<div class="lh-stat" id="${idp}-${i}"><div class="ar-num" style="font-size:${nf}px;color:var(--canvas-ink);display:flex;align-items:baseline;justify-content:center;gap:4px">${s.prefix ? `<span style="font-size:${ufs}px;font-weight:600;color:var(--muted)">${esc(s.prefix)}</span>` : ''}<span id="${idp}-v-${i}">${Number.isFinite(s.v) ? '0' : esc(s.raw)}</span>${s.unit ? `<span style="font-size:${ufs}px;font-weight:700;color:var(--lm-canvas-acc)">${esc(s.unit)}</span>` : ''}</div>${s.label ? `<div style="margin-top:10px;font-size:${lf}px;color:var(--muted);text-align:center;white-space:nowrap">${esc(s.label)}</div>` : ''}</div>`;
};

export function build(ctx, o) {
  const style = ['stamp', 'logos', 'isometric', 'benchmark', 'cta', 'lockup'].includes(o.style) ? o.style : 'stamp';
  const device = ['dashboard', 'phone', 'laptop', 'none'].includes(o.device) ? o.device : (style === 'benchmark' ? 'laptop' : style === 'cta' ? 'none' : style === 'lockup' || style === 'logos' ? 'none' : 'dashboard');
  const L = layout(ctx, { presenter: 'none', keepPresenter: true }), P = L.P;   // 全屏、无口播窗
  const d = { ...BASE[style], ...(o.data || ctx.data || {}) };
  const title = String(d.title ?? '').trim(), sub = String(d.sub ?? '').trim();
  const W0 = L.W, H0 = L.H, { x: sx, y: sy, w: sw, h: sh } = L.box;
  const cy = sy + sh / 2;
  let inner = '', js = '';
  let css = baseCSS({ ...o, P }) + `
.lh-title{font-weight:800;letter-spacing:-.04em;line-height:1.06;color:var(--canvas-ink);white-space:nowrap;text-align:center;}
.lh-w{display:inline-block;}
.lh-mark{flex:none;display:grid;place-items:center;background:linear-gradient(145deg,color-mix(in srgb,var(--accent) 72%,#ffffff),var(--accent) 55%,color-mix(in srgb,var(--accent) 80%,#000000));box-shadow:inset 0 3px 0 rgba(255,255,255,.38),0 18px 44px -14px color-mix(in srgb,var(--accent) 70%,transparent);}
.lh-sub{color:color-mix(in srgb,var(--canvas-ink) 80%,transparent);line-height:1.3;font-weight:600;text-wrap:balance;}
.lh-fade{-webkit-mask-image:linear-gradient(180deg,#000 0%,#000 62%,transparent 97%);mask-image:linear-gradient(180deg,#000 0%,#000 62%,transparent 97%);}
.lh-btn{position:relative;z-index:6;height:auto;font-weight:800;}
.lh-stat{opacity:0;}
`;

  if (style === 'stamp') {
    // 设备先落定 → 压暗 → 巨型标题带图标盖印
    let devHTML = '', rect = null;
    if (device !== 'none') {
      rect = device === 'phone' ? (P ? { x: W0 / 2 - 200, y: 220, w: 400, h: 820 } : { x: W0 / 2 - 210, y: 80, w: 420, h: 860 })
        : device === 'laptop' ? (P ? { x: 20, y: 250, w: 1040, h: 720 } : { x: 385, y: 110, w: 1150, h: 760 })
          : (P ? { x: (W0 - 1500) / 2, y: 220, w: 1500, h: 980 } : { x: 140, y: 30, w: 1640, h: 1000 });
      devHTML = `<div class="lh-fade" style="position:absolute;left:${rect.x}px;top:${rect.y}px;width:${rect.w}px;height:${rect.h}px">${deviceHTML(ctx, device, { x: 0, y: 0, w: rect.w, h: rect.h })}</div>`;
    }
    const isz = P ? 0.78 : 0.92, maxRowW = Math.min(sw, 1680), tw = vis(title, 1.04);
    let tf = P ? 184 : 224;
    for (; tf > 56; tf -= 2) { if ((P ? tw * tf : tw * tf + tf * isz + 44) <= maxRowW) break; }
    const subFs = P ? 40 : 44, subW = Math.min(maxRowW, 1240), subLines = sub ? linesOf(sub, subW, subFs) : 0;
    const mark = Math.round(tf * isz), rowH = Math.max(mark, Math.round(tf * 1.06));
    const grpH = rowH + (sub ? 26 + Math.round(subLines * subFs * 1.3) : 0), top = Math.round(cy - grpH / 2);
    inner = `${devHTML}<div id="lh-scrim" style="position:absolute;inset:0;background:var(--bg);opacity:0"></div>
      <div id="lh-stamp" style="position:absolute;left:${sx + (P ? 0 : Math.round((sw - maxRowW) / 2))}px;top:${top}px;width:${P ? sw : maxRowW}px;display:flex;flex-direction:column;align-items:center;gap:${sub ? 26 : 0}px;opacity:0;transform-origin:50% 50%">
        <div style="display:flex;flex-direction:${P ? 'column' : 'row'};align-items:center;justify-content:center;gap:${P ? 30 : 46}px">
          <span class="lh-mark" style="width:${mark}px;height:${mark}px;border-radius:${Math.round(mark * 0.26)}px">${lmBrand(title, { size: Math.round(mark * 0.46), onAccent: true })}</span>
          <div class="lh-title" style="font-size:${tf}px">${lmWords(title, { cls: 'lm-w lh-w', accentLast: 2 })}</div>
        </div>
        ${sub ? `<div class="lh-sub" id="lh-sub" style="font-size:${subFs}px;max-width:${subW}px;text-align:center;opacity:0">${esc(sub)}</div>` : ''}
      </div>`;
    const hasDev = device !== 'none', tS = hasDev ? 1.75 : 0.35;
    js = (hasDev ? `tl.fromTo('#lh-dev',{opacity:0,y:80,scale:.94},{opacity:1,y:0,scale:1,duration:.9,ease:'expo.out'},0.1);` +
      (device === 'dashboard' && !screenSrc(ctx) ? `tl.fromTo('#lh-dev .lh-bars i',{scaleY:0},{scaleY:1,duration:.8,ease:'expo.out',stagger:.04},0.4);` : '') +
      `tl.fromTo('#lh-scrim',{opacity:0},{opacity:.84,duration:.7,ease:'power2.inOut'},1.2);` : '') +
      `tl.fromTo('#lh-stamp',{opacity:0,scale:2.1},{opacity:1,scale:1,duration:.34,ease:'power4.in'},${tS});` +
      `tl.to('#lh-stamp',{scale:.96,duration:.07,ease:'power2.in'},${F(tS + 0.34)}).to('#lh-stamp',{scale:1,duration:.4,ease:'elastic.out(1,.5)'},${F(tS + 0.41)});` +
      (hasDev ? `tl.to('#lh-dev',{scale:.985,duration:.07,ease:'power2.in'},${F(tS + 0.34)}).to('#lh-dev',{scale:1,duration:.35,ease:'power2.out'},${F(tS + 0.41)});` : '') +
      (sub ? `tl.fromTo('#lh-sub',{opacity:0,y:16},{opacity:1,y:0,duration:.55,ease:'expo.out'},${F(tS + 0.6)});` : '');
  } else if (style === 'logos') {
    // 上方数字跳升作社会证明，下方字标网格静静落位
    const logos = (Array.isArray(d.logos) && d.logos.length ? d.logos : BASE.logos.logos).map(l => (typeof l === 'string' ? { label: l } : l)).filter(l => l && String(l.label ?? '').trim()).slice(0, 12);
    const stats = parseStats(d.stats, 3, BASE.logos.stats), n = logos.length;
    const headH = d.title ? (P ? 116 : 108) : 0, statH = Math.min(P ? 220 : 204, Math.round(sh * 0.27));
    const gap = P ? 18 : 22, gridTop = sy + headH + statH + (P ? 44 : 48), gridH = sy + sh - gridTop;
    let nf = P ? 124 : 136; const lf = P ? 28 : 30, sgap = P ? 48 : 92;
    const statW = s => Math.max(nf * (vis(s.prefix + s.raw) * 0.98) + (s.unit ? Math.round(nf * 0.42) * vis(s.unit) + 6 : 0), s.label ? lf * vis(s.label) : 0);
    for (; nf > 60; nf -= 6) { if (stats.reduce((a, s) => a + statW(s), 0) + (stats.length - 1) * sgap <= sw - 20) break; }
    let cols = P ? (n <= 4 ? 2 : 3) : 2, best = Infinity;
    if (!P) for (const c of [2, 3, 4, 5, 6]) {
      const r = Math.ceil(n / c), last = n - (r - 1) * c; if (r > 3) continue;
      const pen = (last < c ? (c - last) * 0.6 : 0) + Math.abs(r - 2.4) * 0.5 + (n / c < 1.5 ? 1 : 0) - c * 0.01;
      if (pen < best) { best = pen; cols = c; }
    }
    const rows = Math.ceil(n / cols), tw = Math.floor((sw - gap * (cols - 1)) / cols), th = Math.floor((gridH - gap * (rows - 1)) / rows);
    const lfs = tw >= 330 ? 40 : tw >= 240 ? 34 : 28;
    css += `.lh-logo{display:flex;align-items:center;justify-content:center;gap:${Math.round(lfs * 0.5)}px;background:var(--lm-logo-bg);border:var(--lm-logo-border);border-radius:22px;box-shadow:var(--lm-logo-shadow);color:var(--ink);}
.lh-logo b{font-weight:800;letter-spacing:-.02em;white-space:nowrap;}`;
    inner = `${d.title ? `<h1 class="lh-title" id="lh-h" style="position:absolute;left:${sx}px;top:${sy}px;width:${sw}px;font-size:${P ? 60 : 64}px;font-weight:700;opacity:0">${lmWords(title, { cls: 'lm-w lh-w', accentLast: 2 })}</h1>` : ''}
      <div id="lh-stats" style="position:absolute;left:${sx}px;top:${sy + headH}px;width:${sw}px;height:${statH}px;display:flex;align-items:center;justify-content:center;gap:${sgap}px">
        ${stats.map((s, i) => statHTML(s, i, nf, lf, 'lh-st')).join('')}
      </div>
      <div id="lh-grid" style="position:absolute;left:0;top:${gridTop}px;width:${W0}px;height:${gridH}px">${logos.map((l, i) => {
        const r = Math.floor(i / cols), cnt = r === rows - 1 ? n - r * cols : cols, w = Math.floor((sw - gap * (cnt - 1)) / cnt);
        const x = sx + (i - r * cols) * (w + gap), y = r * (th + gap), ib = Math.round(lfs * 1.5);
        const lfi = Math.max(20, fitPx(l.label, w - (tw >= 210 ? ib + Math.round(lfs * 0.5) : 0) - 56, lfs, 20));
        return `<div class="lh-logo" id="lh-lg-${i}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${th}px;opacity:0">${tw >= 210 ? `<span class="lm-logo-box" style="width:${ib}px;height:${ib}px;border-radius:${Math.round(ib * 0.42)}px">${lmBrand(l.label, { size: Math.round(ib * 0.58), theme: ctx.theme })}</span>` : ''}<b style="font-size:${lfi}px">${esc(l.label)}</b></div>`;
      }).join('')}</div>`;
    js = (d.title ? `tl.fromTo('#lh-h',{opacity:0,y:18,filter:'blur(8px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.6,ease:'expo.out',clearProps:'filter'},0.1);` : '') +
      stats.map((s, i) => `tl.fromTo('#lh-st-${i}',{opacity:0,y:22},{opacity:1,y:0,duration:.55,ease:'expo.out'},${F(0.35 + i * 0.14)});` + countJS(s, `lh-st-v-${i}`, 0.45 + i * 0.14)).join('\n') +
      `tl.fromTo('.lh-logo',{opacity:0,y:14},{opacity:1,y:0,duration:.55,ease:'power2.out',stagger:${F(Math.min(0.07, 0.8 / Math.max(1, n)))}},1.25);`;
  } else if (style === 'isometric') {
    // 倾斜地面（CSS 3D 变换）+ 平躺的立体字 + 旁边嵌产品窗口占位
    const tw = vis(title, 1.04), maxProj = P ? 940 : device === 'none' ? 1500 : 1240;
    const tf = Math.max(72, Math.min(P ? 204 : 244, Math.floor(maxProj / ((tw + 1.2) * 0.75) / 2) * 2));
    const S2 = P ? 1560 : 1600, cx = P ? W0 / 2 : (device === 'none' ? W0 / 2 : 690), cyc = P ? 1040 : 500;
    const depth = Array.from({ length: 14 }, (_, k) => `${(k + 1) * 2}px ${(k + 1) * 2}px 0 var(--lh-depth)`).join(',');
    let winHTML = '', win = null;
    if (device !== 'none') {
      if (device === 'phone') win = P ? { x: W0 / 2 - 170, y: 170, w: 340, h: 700 } : { x: 1440, y: 140, w: 360, h: 740 };
      else if (device === 'laptop') win = P ? { x: 90, y: 180, w: 900, h: 510 } : { x: 1280, y: 360, w: 560, h: 360 };
      else win = P ? { x: 100, y: 170, w: 880, h: 520 } : { x: 1290, y: 310, w: 550, h: 420 };
      winHTML = `<div id="lh-win" style="position:absolute;left:${win.x}px;top:${win.y}px;width:${win.w}px;height:${win.h}px;opacity:0;perspective:1600px">
        <div class="lh-tilt" style="position:absolute;inset:0;transform:${P ? 'rotateX(6deg)' : 'rotateY(-16deg) rotateX(5deg)'}">${deviceHTML(ctx, device, { x: 0, y: 0, w: win.w, h: win.h }, { show: true })}</div></div>`;
    }
    inner = `<div id="lh-ground" style="position:absolute;left:${Math.round(cx - S2 / 2)}px;top:${Math.round(cyc - S2 / 2)}px;width:${S2}px;height:${S2}px;perspective:2600px;perspective-origin:50% 30%;opacity:0">
        <div class="lh-plane" style="position:absolute;inset:0;transform:rotateX(60deg) rotateZ(-45deg);transform-style:preserve-3d;display:grid;place-items:center">
          <i class="lh-gfill" style="position:absolute;inset:0;border-radius:36px;border:3px solid color-mix(in srgb,var(--accent) 72%,transparent);background:color-mix(in srgb,var(--accent) 13%,transparent) repeating-linear-gradient(0deg,transparent 0 79px,color-mix(in srgb,var(--accent) 34%,transparent) 79px 81px)"></i>
          <i class="lh-gfill" style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 79px,color-mix(in srgb,var(--accent) 34%,transparent) 79px 81px)"></i>
          <div class="lh-iso" id="lh-iso" style="font-size:${tf}px">${esc(title)}</div>
        </div>
      </div>${winHTML}
      ${sub ? `<span class="lm-pill" id="lh-iso-sub" style="position:absolute;left:${sx}px;top:${sy + sh - (P ? 66 : 70)}px;font-size:${P ? 28 : 30}px;opacity:0">${lmIcon('sparkle', { size: 26, stroke: 'var(--accent-ink)', sw: 2.2 })}&nbsp;${esc(sub)}</span>` : ''}`;
    css += `.lh-iso{--lh-depth:color-mix(in srgb,var(--canvas-ink) 36%,var(--bg));position:relative;font-weight:800;letter-spacing:-.02em;line-height:1.2;white-space:nowrap;color:var(--canvas-ink);text-shadow:${depth},34px 34px 48px color-mix(in srgb,var(--canvas-ink) 24%,transparent);}`;
    js = `tl.fromTo('#lh-ground',{opacity:0,y:60},{opacity:1,y:0,duration:.9,ease:'expo.out'},0.1);` +
      `tl.fromTo('#lh-iso',{opacity:0,z:640},{opacity:1,z:0,duration:.95,ease:'power2.in'},0.45);` +
      (win ? `tl.fromTo('#lh-win',{opacity:0,y:80,scale:.9},{opacity:1,y:0,scale:1,duration:.8,ease:'expo.out'},1.15);` : '') +
      (sub ? `tl.fromTo('#lh-iso-sub',{opacity:0,y:12},{opacity:1,y:0,duration:.5,ease:'expo.out'},1.75);` : '');
  } else if (style === 'benchmark') {
    // 笔记本播放画面占位 + 斜置金属倍数标一路跳升
    const mult = (d.multiplier && d.multiplier.value != null) ? d.multiplier : BASE.benchmark.multiplier;
    const mv = num(mult.value), rawv = String(mult.value ?? ''), mu = String(mult.unit ?? ''), cap = sub || '性能提升';
    const bw = P ? 1040 : 1160, swd = Math.round(bw / 1.2), shh = Math.round(swd * 0.625);
    const lap = P ? { x: (W0 - bw) / 2, y: 170, w: bw, h: shh + 22 } : { x: 110, y: Math.round(cy - (shh + 22) / 2 - 16), w: bw, h: shh + 22 };
    const bwid = P ? 820 : 660, bhgt = P ? 440 : 400, bx = P ? (W0 - bwid) / 2 : 1180, by = device === 'none' ? Math.round(cy - bhgt / 2) : P ? 900 : Math.round(cy - bhgt / 2 - 20);
    const numTxt = Number.isFinite(mv) ? mv.toLocaleString('en-US') : rawv;   // 滚动结束时的最终写法
    let nfs = P ? 216 : 256;
    for (; nfs > 80; nfs -= 4) { if (vis(numTxt) * nfs * 1.02 + vis(mu) * nfs * 0.36 + 120 <= bwid) break; }
    inner = (device !== 'none' ? deviceHTML(ctx, device, lap, { body: 'player' }) : '') +
      `<div class="lh-badge" id="lh-badge" style="position:absolute;left:${bx}px;top:${by}px;width:${bwid}px;height:${bhgt}px;opacity:0">
        ${[[26, 26], [bwid - 26, 26], [26, bhgt - 26], [bwid - 26, bhgt - 26]].map(([a, b]) => `<i style="position:absolute;left:${a - 6}px;top:${b - 6}px;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffffff,color-mix(in srgb,var(--canvas-ink) 40%,var(--surface)) 60%);box-shadow:0 1px 2px rgba(0,0,0,.35)"></i>`).join('')}
        <div class="ar-num" id="lh-mnum" style="font-size:${nfs}px;color:var(--ink);display:flex;align-items:baseline;justify-content:center;gap:8px;text-shadow:0 2px 0 color-mix(in srgb,#ffffff 30%,transparent)"><span id="lh-mv">${Number.isFinite(mv) ? '0' : esc(rawv)}</span>${mu ? `<span style="font-size:${Math.round(nfs * 0.36)}px;color:var(--lm-card-acc)">${esc(mu)}</span>` : ''}</div>
        <div class="lh-cap" id="lh-cap" style="font-size:${P ? 38 : 40}px;opacity:0">${esc(cap)}</div>
      </div>`;
    css += `.lh-badge{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;border-radius:34px;background:linear-gradient(155deg,color-mix(in srgb,var(--surface-2,var(--surface)) 100%,#ffffff),var(--surface) 52%,color-mix(in srgb,var(--surface-2,var(--surface)) 100%,#000000));border:2px solid color-mix(in srgb,var(--canvas-ink) 36%,transparent);box-shadow:var(--shadow),inset 0 3px 0 color-mix(in srgb,#ffffff 42%,transparent),inset 0 -2px 0 color-mix(in srgb,#000000 18%,transparent);}
.lh-cap{font-weight:700;color:var(--muted);letter-spacing:.06em;}`;
    js = (device !== 'none' ? `tl.fromTo('#lh-dev',{opacity:0,y:70,scale:.94},{opacity:1,y:0,scale:1,duration:.9,ease:'expo.out'},0.1);` : '') +
      `tl.fromTo('#lh-badge',{opacity:0,y:80,scale:.78,rotation:-18},{opacity:1,y:0,scale:1,rotation:-8,duration:.75,ease:'back.out(1.5)'},0.9);` +
      countJS({ v: mv, raw: rawv, digits: 0 }, 'lh-mv', 1.0, 2.0) +
      `tl.fromTo('#lh-cap',{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:'expo.out'},1.35);tl.to('#lh-badge',{y:-24,duration:2.2,ease:'power1.out'},1.7);`;
  } else if (style === 'cta') {
    // 巨型光标滑到按钮上点下去 → 画面折收成字标卡
    const btn = String(d.cta || '立即体验'), bfs = P ? 48 : 56, bh = Math.round(bfs * 2.3), bw = Math.round(vis(btn, 1.04) * bfs + bfs * 2.6);
    let devRect = null, opt = {};
    if (device === 'phone') { devRect = P ? { x: W0 / 2 - 200, y: 150, w: 400, h: 820 } : { x: W0 / 2 - 230, y: 50, w: 460, h: 880 }; }
    else if (device === 'laptop') { const b = P ? 1040 : 1180, s = Math.round(b / 1.2), hh = Math.round(s * 0.625); devRect = P ? { x: (W0 - b) / 2, y: 150, w: b, h: hh + 22, hh } : { x: (W0 - b) / 2, y: 110, w: b, h: hh + 22, hh }; }
    else if (device === 'dashboard') devRect = P ? { x: 60, y: 150, w: 960, h: 780 } : { x: 260, y: 60, w: 1400, h: 800 };
    const bcx = W0 / 2, bcy = device === 'none' ? Math.round(cy + (P ? 70 : 50)) : device === 'phone' ? devRect.y + devRect.h - bh * 0.62 - 34 : device === 'laptop' ? devRect.y + devRect.hh * 0.72 : devRect.y + devRect.h - bh * 0.62 - 36;
    const pw = Math.min(sw, P ? 944 : 1320), ph = Math.min(sh, P ? 700 : 560), markA = P ? 150 : 170;
    const dx = P ? 250 : 560, dy = P ? 470 : 400, cs = 2.6;
    // 折收后的字标卡
    const padB = P ? 56 : 72, markB = P ? 132 : 150, maxT = P ? pw - 2 * padB : pw - 2 * padB - markB - 52;
    const tf = fitPx(title, maxT, P ? 132 : 168, 48, 1.04), subFs = P ? 38 : 42, subW = Math.min(maxT, 900), subLines = sub ? linesOf(sub, subW, subFs) : 0;
    const cardW = Math.min(sw, P ? 944 : 1320), cardH = P ? markB + 34 + Math.round(tf * 1.1) + (sub ? 18 + Math.round(subLines * subFs * 1.3) : 0) + 2 * padB : Math.max(markB, Math.round(tf * 1.1) + (sub ? 18 + Math.round(subLines * subFs * 1.3) : 0)) + 2 * padB;
    inner = `<div id="lh-foldA" style="position:absolute;inset:0">
        ${device === 'none' ? `<div class="ar-panel" id="lh-dev" style="position:absolute;left:${Math.round((W0 - pw) / 2)}px;top:${Math.round(cy - ph / 2)}px;width:${pw}px;height:${ph}px;opacity:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 52 : 56}px">
            <span class="lh-mark" style="width:${markA}px;height:${markA}px;border-radius:${Math.round(markA * 0.26)}px">${lmBrand(title, { size: Math.round(markA * 0.46), onAccent: true })}</span>
            <span class="lm-cta lh-btn" id="lh-btn" style="font-size:${bfs}px;height:${bh}px;padding:0 ${Math.round(bfs * 1.3)}px;opacity:0">${esc(btn)}${lmIcon('arrowRight', { size: Math.round(bfs * 0.8), stroke: 'currentColor', sw: 2.6 })}</span>
          </div>`
        : deviceHTML(ctx, device, devRect, device === 'dashboard' ? {} : { body: 'player' })}
        ${device !== 'none' ? `<span class="lm-cta lh-btn" id="lh-btn" style="position:absolute;left:${Math.round(bcx - bw / 2)}px;top:${Math.round(bcy - bh / 2)}px;font-size:${bfs}px;height:${bh}px;opacity:0">${esc(btn)}${lmIcon('arrowRight', { size: Math.round(bfs * 0.8), stroke: 'currentColor', sw: 2.6 })}</span>` : ''}
        <i id="lh-ripple" style="position:absolute;left:${Math.round(bcx - bh / 2)}px;top:${Math.round(bcy - bh / 2)}px;width:${bh}px;height:${bh}px;border-radius:50%;border:6px solid var(--accent);opacity:0"></i>
        ${lmCursor('lh-cur').replace('class="lm-cursor"', `class="lm-cursor" style="left:${Math.round(bcx - 6)}px;top:${Math.round(bcy - 4)}px;opacity:0"`)}
      </div>
      <div class="ar-panel" id="lh-foldB" style="position:absolute;left:${Math.round((W0 - cardW) / 2)}px;top:${Math.round(cy - cardH / 2)}px;width:${cardW}px;height:${Math.round(cardH)}px;opacity:0;display:flex;flex-direction:${P ? 'column' : 'row'};align-items:center;justify-content:center;gap:${P ? 34 : 52}px;padding:${padB}px">
        <span class="lh-mark" style="width:${markB}px;height:${markB}px;border-radius:${Math.round(markB * 0.26)}px">${lmBrand(title, { size: Math.round(markB * 0.46), onAccent: true })}</span>
        <div style="display:flex;flex-direction:column;align-items:${P ? 'center' : 'flex-start'};gap:${sub ? 18 : 0}px">
          <div class="lh-title" id="lh-lk-title" style="font-size:${tf}px;color:var(--ink);text-align:${P ? 'center' : 'left'}">${lmWords(title, { cls: 'lm-w lh-w', accentLast: 2 })}</div>
          ${sub ? `<div class="lh-sub" id="lh-lk-sub" style="font-size:${subFs}px;max-width:${subW}px;color:var(--muted);text-align:${P ? 'center' : 'left'};opacity:0">${esc(sub)}</div>` : ''}
        </div>
      </div>`;
    const nw = Math.max(1, [...title].length);
    js = `tl.fromTo('#lh-dev',{opacity:0,y:50,scale:.96},{opacity:1,y:0,scale:1,duration:.7,ease:'expo.out'},0.1);` +
      (device === 'dashboard' && !screenSrc(ctx) ? `tl.fromTo('#lh-dev .lh-bars i',{scaleY:0},{scaleY:1,duration:.7,ease:'expo.out',stagger:.035},0.35);` : '') +
      `tl.fromTo('#lh-btn',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.45,ease:'back.out(2)'},0.4);` +
      `tl.fromTo('#lh-cur',{opacity:0,x:${dx},y:${dy},scale:${cs}},{opacity:1,x:${Math.round(dx * 0.92)},y:${Math.round(dy * 0.92)},duration:.2,ease:'power1.out'},0.8);` +
      `tl.to('#lh-cur',{x:0,y:0,duration:.95,ease:'power2.inOut'},1.0);` +
      `tl.to('#lh-btn',{scale:.93,duration:.09,ease:'power2.in'},1.95).to('#lh-btn',{scale:1,duration:.3,ease:'back.out(3)'},2.04);` +
      `tl.to('#lh-cur',{scale:${cs - 0.3},duration:.09},1.95).to('#lh-cur',{scale:${cs},duration:.14},2.04);` +
      `tl.fromTo('#lh-ripple',{opacity:.8,scale:.3},{opacity:0,scale:2.8,duration:.6,ease:'power2.out'},1.95);` +
      `tl.to('#lh-cur',{x:${Math.round(dx * 0.6)},y:${Math.round(dy * 0.6)},opacity:0,duration:.45,ease:'power2.in'},2.4);` +
      `tl.fromTo('#lh-foldA',{rotationX:0,opacity:1},{rotationX:-84,opacity:0,transformPerspective:1800,transformOrigin:'50% 0%',duration:.75,ease:'power3.inOut'},2.8);` +
      `tl.fromTo('#lh-foldB',{rotationX:72,opacity:0,y:40},{rotationX:0,opacity:1,y:0,transformPerspective:1800,transformOrigin:'50% 100%',duration:.9,ease:'expo.out'},3.1);` +
      `tl.fromTo('#lh-lk-title .lm-w',{opacity:0,y:14},{opacity:1,y:0,duration:.45,ease:'expo.out',stagger:${F(Math.min(0.06, 0.5 / nw))}},3.6);` +
      (sub ? `tl.fromTo('#lh-lk-sub',{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:'expo.out'},3.95);` : '');
  } else {
    // 字标 + 标语 + 两枚结果标
    const mark = P ? 132 : 156, tf = fitPx(title, sw, P ? 160 : 188, 56, 1.04);
    const subFs = P ? 38 : 44, subW = Math.min(sw, 1240), subLines = sub ? linesOf(sub, subW, subFs) : 0;
    let badges = parseStats(d.stats, 2, []);
    if (!badges.length && d.multiplier && d.multiplier.value != null) badges = parseStats([{ value: d.multiplier.value, unit: d.multiplier.unit || '', label: sub || '' }], 2, []);
    if (!badges.length) badges = parseStats(BASE.lockup.stats, 2, []);
    const bf = P ? 80 : 92, blf = P ? 27 : 29, bH = P ? 118 : 126, bgap = P ? 20 : 28, bpad = P ? 34 : 44;
    const bW = s => Math.round(bf * (vis(s.prefix + s.raw) * 0.98 + (s.unit ? vis(s.unit) * 0.42 + 0.08 : 0)) + (s.label ? blf * vis(s.label) + 22 : 0) + bpad * 2);
    let allW = badges.reduce((a, s) => a + bW(s), 0) + bgap * (badges.length - 1), k = 1;
    if (allW > sw) k = (sw - 10) / allW;
    const total = mark + 34 + Math.round(tf * 1.08) + (sub ? 22 + Math.round(subLines * subFs * 1.3) : 0) + (badges.length ? 54 + bH : 0);
    let y = Math.round(cy - total / 2);
    inner = `<span class="lh-mark" id="lh-lk-mark" style="position:absolute;left:${Math.round((W0 - mark) / 2)}px;top:${y}px;width:${mark}px;height:${mark}px;border-radius:${Math.round(mark * 0.26)}px;opacity:0">${lmBrand(title, { size: Math.round(mark * 0.46), onAccent: true })}</span>`;
    y += mark + 34;
    inner += `<div class="lh-title" id="lh-lk-title" style="position:absolute;left:${sx}px;top:${y}px;width:${sw}px;font-size:${tf}px">${lmWords(title, { cls: 'lm-w lh-w', accentLast: 2 })}</div>`;
    y += Math.round(tf * 1.08) + (sub ? 22 : 0);
    if (sub) { inner += `<div class="lh-sub" id="lh-lk-sub" style="position:absolute;left:${sx + (sw - subW) / 2}px;top:${y}px;width:${subW}px;font-size:${subFs}px;text-align:center;opacity:0">${esc(sub)}</div>`; y += Math.round(subLines * subFs * 1.3); }
    css += `.lh-badge{display:inline-flex;align-items:center;justify-content:center;gap:20px;height:${bH}px;padding:0 ${bpad}px;border-radius:999px;background:var(--lm-pill-bg);border:var(--lm-pill-border);box-shadow:var(--lm-pill-shadow);color:var(--ink);white-space:nowrap;}`;
    if (badges.length) {
      y += 54;
      inner += `<div id="lh-badges" style="position:absolute;left:${sx}px;top:${y}px;width:${sw}px;height:${Math.round(bH * k)}px;display:flex;align-items:center;justify-content:center;gap:${Math.round(bgap * k)}px;transform-origin:50% 50%">${badges.map((s, i) => `<div class="lh-badge" id="lh-bd-${i}" style="transform:scale(${k});opacity:0"><span class="ar-num" style="font-size:${bf}px;display:inline-flex;align-items:baseline;gap:2px">${s.prefix ? `<span style="font-size:${Math.round(bf * 0.5)}px;color:var(--muted)">${esc(s.prefix)}</span>` : ''}<span id="lh-bd-v-${i}">${Number.isFinite(s.v) ? '0' : esc(s.raw)}</span>${s.unit ? `<span style="font-size:${Math.round(bf * 0.44)}px;color:var(--lm-card-acc);margin-left:4px">${esc(s.unit)}</span>` : ''}</span>${s.label ? `<span style="font-size:${blf}px;font-weight:600;color:var(--muted)">${esc(s.label)}</span>` : ''}</div>`).join('')}</div>`;
    }
    js = `tl.fromTo('#lh-lk-mark',{opacity:0,scale:.4},{opacity:1,scale:1,duration:.55,ease:'back.out(2)'},0.2);` +
      `tl.fromTo('#lh-lk-title .lm-w',{opacity:0,y:18,filter:'blur(8px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.55,ease:'expo.out',stagger:${F(Math.min(0.07, 0.5 / Math.max(1, [...title].length)))},clearProps:'filter'},0.5);` +
      (sub ? `tl.fromTo('#lh-lk-sub',{opacity:0,y:12},{opacity:1,y:0,duration:.5,ease:'expo.out'},1.1);` : '') +
      badges.map((s, i) => `tl.fromTo('#lh-bd-${i}',{opacity:0,scale:${F(0.6 * k)}},{opacity:1,scale:${F(k)},duration:.5,ease:'back.out(2)'},${F(1.35 + i * 0.2)});` + countJS(s, `lh-bd-v-${i}`, 1.45 + i * 0.2)).join('\n');
  }
  const D = o.duration || 6.6;
  js += `tl.to({},{duration:.01},${F(D - 0.01)});`;
  return wrap(ctx, L, `<div id="lh-stage" style="position:absolute;inset:0;overflow:hidden">${inner}</div>`, css, js, D, { noAutocentre: true });
}
