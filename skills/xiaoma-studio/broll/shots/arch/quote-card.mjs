// 引语家族：plaque（装框引语牌）/ wall（好评墙）/ post（帖子拍结论）/ card（人物卡特质章）
// data: { quotes:[{text, by?, avatar?, stars?}], title?, stamp? }   options: { style, highlight, presenter }
//   highlight：数字 = 强调的下标（plaque 选哪条、wall 抬起哪条、post 选哪条）；字符串 = 正文里要高亮的短语；
//   正文里也可以直接用 *短语* 或 [[短语]] 标出高亮。avatar 填 images 的槽位名或图片地址；没有图用首字圆形。
//   plaque：quotes 恰好两条时，第二条当译文 / 释义小字（双语引语）。
//   card：title 是名字，quotes[0].by 是头衔，quotes[].text 当特质短语，最后盖下 stamp。
import { layout, wrap, header, headerJS, baseCSS, esc, icon, lmWords, slotMedia } from './_layout.mjs';

const EX = {
  title: '他们这样评价',
  stamp: '值得信赖',
  quotes: [
    { text: '把重复交给工具，把判断留给团队。', by: '林晓', stars: 5 },
    { text: '上手第一天就跑通了整套流程', by: '陈默', stars: 5 },
    { text: '界面干净，几乎不用学', by: '赵一鸣', stars: 4 },
    { text: '每周至少省下三个小时', by: '周然', stars: 5 },
    { text: '团队里最不爱学工具的人也用起来了', by: '吴笛', stars: 5 },
  ],
};
const EX_PLAQUE = { title: '团队共识', stamp: '', quotes: [{ text: '把重复交给工具，把判断留给团队。', by: '林晓 · 产品负责人', stars: 0 }] };
const EX_POST = { title: '', stamp: '真实好评', quotes: [{ text: '本来只是试试，结果*第一天就跑通了整套流程*，周报自动生成，同事还以为我加了班。', by: '陈默', stars: 5 }] };
const EX_CARD = { title: '林晓', stamp: '可以托付', quotes: [{ text: '守时', by: '产品负责人' }, { text: '懂业务' }, { text: '会讲故事' }, { text: '数据敏感' }] };

const SERIF = 'Georgia,"Times New Roman","Songti SC","Noto Serif SC",serif';
const STAR = size => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.4l2.95 6.05 6.65.93-4.83 4.66 1.16 6.6L12 17.5l-5.93 3.14 1.16-6.6L2.4 9.38l6.65-.93z"/></svg>`;
const F = n => Number(n.toFixed(2));
const isCJK = s => /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(String(s ?? ''));
// 排版估宽（em）：汉字 1、宽字母 W/M .96、m/w .86、大写 .7、数字 .62、小写 .57、窄标点 .3、空格 .28
const vis = (s, k = 1) => k * [...String(s ?? '')].reduce((a, c) => a + (/[\u2e80-\uffff]/.test(c) ? 1 : /[WM]/.test(c) ? 0.96 : /[mw]/.test(c) ? 0.86 : /[A-Z]/.test(c) ? 0.7 : /\d/.test(c) ? 0.62 : /[.,:;'!|·]/.test(c) ? 0.3 : c === ' ' ? 0.28 : /[a-z]/.test(c) ? 0.57 : 0.72), 0) || 1;
const linesOf = (text, maxW, fs) => Math.max(1, Math.ceil((vis(text) * fs * 1.02) / Math.max(1, maxW)));
const fitPx = (text, maxW, maxPx, minPx) => { let fz = maxPx; while (fz > minPx && vis(text) * fz * 1.02 > maxW) fz -= 2; return fz; };
const splitChars = s => (isCJK(s) ? [...s] : String(s).split(/\s+/).filter(Boolean));

// 正文拆字（中文逐字、英文逐词），*短语* / [[短语]] 或 hl 指定的短语包成 .ar-hl
function rich(text, hl = '') {
  const raw = String(text ?? ''), out = [];
  let last = 0, m, phrase = '';
  const re = /\[\[([^\]]+)\]\]|\*([^*\n]+)\*/g;
  while ((m = re.exec(raw))) {
    if (m.index > last) out.push({ t: raw.slice(last, m.index), on: false });
    const p = m[1] ?? m[2];
    if (!phrase) phrase = p;
    out.push({ t: p, on: true });
    last = m.index + m[0].length;
  }
  if (last < raw.length) out.push({ t: raw.slice(last), on: false });
  const segs = [];
  for (const p of out) {
    if (!p.on && !phrase && hl && p.t.includes(hl)) {
      p.t.split(hl).forEach((s, k, arr) => { if (s) segs.push({ t: s, on: false }); if (k < arr.length - 1) segs.push({ t: hl, on: true }); });
    } else segs.push(p);
  }
  const plain = segs.map(p => p.t).join('');
  const html = segs.map(p => splitChars(p.t).map(ch => `<span class="ar-ch${p.on ? ' ar-hl' : ''}">${esc(ch)}</span>`).join(isCJK(p.t) ? '' : ' ')).join('');
  return { html, plain, phrase };
}

// 圆形头像位：有图（图片 / 视频都行）用图，没图用首字圆形
function avatar(ctx, q, i, size, { single = false, radius = '50%', key = 'av' + i } = {}) {
  const imgs = ctx.images || {};
  const src = q.avatar ? (imgs[q.avatar] || q.avatar) : (imgs['avatar' + i] || imgs['a' + i] || (single ? (imgs.avatar || imgs.portrait || '') : ''));
  const box = `width:${size}px;height:${size}px;border-radius:${radius}`;
  if (src) return `<div class="ar-av" style="${box}">${slotMedia(src, { cls: 'ar-av-img', key, alt: q.by || '头像', style: 'width:100%;height:100%;object-fit:cover;display:block' })}</div>`;
  return `<div class="ar-av" style="${box};font-size:${Math.round(size * 0.4)}px">${esc([...String(q.by || '客')][0] || '客')}</div>`;
}

const stage = (L, inner) => (L.mode === 'none' ? `<div id="ar-stage" style="position:absolute;left:${L.box.x}px;top:${L.box.y}px;width:${L.box.w}px;height:${L.box.h}px">${inner}</div>` : inner);

export function build(ctx, o) {
  const style = ['plaque', 'wall', 'post', 'card'].includes(o.style) ? o.style : 'plaque';
  const L = layout(ctx, o), P = L.P;
  const base = style === 'card' ? EX_CARD : style === 'post' ? EX_POST : style === 'plaque' ? EX_PLAQUE : EX;
  const d = { ...base, ...(o.data || ctx.data || {}) };
  if (!Array.isArray(d.quotes) || !d.quotes.length) d.quotes = base.quotes;
  const quotes = d.quotes.filter(q => q && String(q.text ?? '').trim())
    .map(q => ({ text: String(q.text).trim(), by: String(q.by ?? '').trim(), avatar: q.avatar || '', stars: Math.max(0, Math.min(5, Math.round(Number(q.stars) || 0))) }));
  const stamp = String(d.stamp ?? '').trim();
  const { w: W, h: H } = L.box;
  const hiOf = n => (Number.isInteger(o.highlight) && o.highlight >= 0 && o.highlight < n ? o.highlight : 0);
  let inner = '', js = '';
  let css = baseCSS({ ...o, P }) + `
.ar-ch{display:inline-block;white-space:pre;}
.ar-hl{font-weight:800;color:var(--lm-canvas-acc);background:linear-gradient(180deg,transparent 58%,color-mix(in srgb,var(--accent) 42%,transparent) 58%);border-radius:4px;}
.ar-card .ar-hl,.ar-panel .ar-hl{color:var(--lm-card-acc);}
.ar-av{overflow:hidden;flex:none;display:grid;place-items:center;background:var(--lm-soft);color:var(--lm-soft-ink);font-weight:700;border:2px solid var(--lm-line);}
.ar-av-img{width:100%;height:100%;object-fit:cover;display:block;}
.ar-star{color:var(--warn);display:inline-flex;}
.ar-card .ar-star,.ar-panel .ar-star{filter:drop-shadow(0 2px 6px color-mix(in srgb,var(--warn) 45%,transparent));}
`;

  if (style === 'plaque') {
    // 装框引语牌：金引号 + 一句引语 + 署名（可带口播分屏）
    const hi = hiOf(quotes.length), q = quotes[hi];
    const q2 = quotes.length === 2 ? quotes[1 - hi] : null;   // 两条 = 原文 + 译文
    const pw = Math.min(W, P ? 968 : 1500), padX = P ? 46 : 80, padY = P ? 46 : 60;
    const mark = P ? 136 : 172, markH = Math.round(mark * 0.6);
    const textW = pw - padX * 2, v = vis(q.text);
    let fs = P ? (v <= 30 ? 86 : 72) : (v <= 22 ? Math.max(56, fitPx(q.text, textW, v <= 12 ? 100 : 88, 56) & ~1) : 72), ph = H, lines = 1, fs2 = 0, lines2 = 0;
    for (; fs >= 30; fs -= 2) {
      lines = linesOf(q.text, textW, fs);
      fs2 = Math.round(fs * 0.5); lines2 = q2 ? linesOf(q2.text, textW, fs2) : 0;
      ph = padY * 2 + (d.title ? 48 : 0) + markH + 8 + lines * fs * 1.26 + (q2 ? 22 + lines2 * fs2 * 1.4 : 0) + (q.by || q.stars ? 32 + 44 : 0);
      if (ph <= H) break;
    }
    ph = Math.min(H, Math.round(ph));
    const starN = q.stars || 0;
    inner = `<div class="ar-panel ar-plaque" id="ar-plaque" style="position:absolute;left:${Math.round((W - pw) / 2)}px;top:${Math.round((H - ph) / 2)}px;width:${pw}px;height:${ph}px;padding:${padY}px ${padX}px;opacity:0">
      ${d.title ? `<div class="ar-kicker" id="ar-kick" style="opacity:0;margin-bottom:18px">${esc(d.title)}</div>` : ''}
      <div class="ar-qmark" id="ar-qmark" style="font-size:${mark}px;height:${markH}px">“</div>
      <div class="ar-qtext" id="ar-qtext" style="font-size:${fs}px">${lmWords(q.text, { cls: 'lm-w ar-ch' })}</div>
      ${q2 ? `<div class="ar-qsub" id="ar-qsub" style="font-size:${fs2}px;opacity:0">${esc(q2.text)}</div>` : ''}
      ${(q.by || starN) ? `<div class="ar-qby" id="ar-qby">${q.by ? `<i class="ar-qrule"></i><span>${esc(q.by)}</span>` : ''}${starN ? `<span class="ar-qstars">${Array.from({ length: 5 }, (_, k) => `<span class="ar-star${k < starN ? '' : ' is-off'}" id="ar-st-${k}" style="opacity:0">${STAR(P ? 30 : 32)}</span>`).join('')}</span>` : ''}</div>` : ''}
    </div>`;
    css += `.ar-plaque::before{content:'';position:absolute;inset:16px;border:2px solid color-mix(in srgb,var(--warn) 50%,transparent);border-radius:14px;pointer-events:none;}
.ar-panel .ar-kicker{color:var(--lm-card-acc);}
.ar-qmark{font:700 ${mark}px/0.6 ${SERIF};color:var(--warn);margin-bottom:8px;transform-origin:24% 62%;}
.ar-qtext{font-weight:650;letter-spacing:-.02em;line-height:1.26;color:var(--ink);}
.ar-qsub{margin-top:22px;line-height:1.4;color:var(--muted);}
.ar-qby{display:flex;align-items:center;gap:16px;margin-top:32px;font-size:${P ? 26 : 28}px;font-weight:600;color:var(--muted);opacity:0;}
.ar-qrule{display:inline-block;width:40px;height:4px;border-radius:2px;background:var(--lm-card-acc);}
.ar-qstars{display:inline-flex;gap:4px;}
.ar-star.is-off{opacity:.28;}
#ar-qmark,#ar-qby{opacity:0;}`;
    const n = [...q.text].length, st = Math.min(0.04, 1.1 / n), tEnd = 0.5 + 0.45 + n * st;
    js = (d.title ? `tl.fromTo('#ar-kick',{opacity:0,y:8},{opacity:1,y:0,duration:.4,ease:'expo.out'},0.3);` : '') +
      `tl.fromTo('#ar-plaque',{opacity:0,y:${P ? 28 : 34},scale:.97},{opacity:1,y:0,scale:1,duration:.75,ease:'expo.out'},0.1);` +
      `tl.fromTo('#ar-qmark',{opacity:0,scale:.2,rotation:-18},{opacity:1,scale:1,rotation:0,duration:.55,ease:'back.out(2.2)'},0.42);` +
      `tl.fromTo('#ar-qtext .ar-ch',{opacity:0,y:16},{opacity:1,y:0,duration:.45,ease:'expo.out',stagger:${F(st)}},0.5);` +
      (q2 ? `tl.fromTo('#ar-qsub',{opacity:0,y:10},{opacity:1,y:0,duration:.45,ease:'expo.out'},${F(tEnd)});` : '') +
      ((q.by || starN) ? `tl.fromTo('#ar-qby',{opacity:0,y:10},{opacity:1,y:0,duration:.45,ease:'expo.out'},${F(tEnd + (q2 ? 0.3 : 0.1))});` : '') +
      (starN ? Array.from({ length: 5 }, (_, k) => `tl.to('#ar-st-${k}',{opacity:${k < starN ? 1 : 0.28},scale:1,duration:.3,ease:'back.out(2.6)'},${F(tEnd + (q2 ? 0.45 : 0.25) + k * 0.06)});`).join('') : '');
  } else if (style === 'wall') {
    // 好评墙：3–6 条带头像位的短评错落叠成一墙，highlight 那条抬起并亮出五星
    const qs = quotes.slice(0, 6), hi = hiOf(qs.length);
    const head = d.title ? header({ ...o, data: d, P }, { size: P ? 54 : 64 }) : '';
    const headH = d.title ? (P ? 150 : 170) : 0, areaH = H - headH;
    const wide = W >= 1480, cols = wide ? Math.min(3, qs.length) : 2;
    const jit = wide ? 10 : 6, gap = P ? 16 : 20, colGap = P ? 18 : 24, lh = 1.38;
    const colW = Math.floor((W - colGap * (cols - 1) - jit * 2) / cols);
    const rows = Math.ceil(qs.length / cols), yStep = areaH > 760 ? 40 : 16;
    const cardMax = (areaH - 20 - yStep - gap * (rows - 1)) / rows;
    const compact = cardMax < 230;
    const padY = compact ? 16 : (P ? 26 : 28), padX = compact ? 18 : 28, av = compact ? 46 : (P ? 68 : 62), g1 = compact ? 10 : 14, nameFs = compact ? 24 : 28;
    const textW = colW - padX * 2, starS = compact ? 24 : 32;
    let fs = P ? 38 : 36;   // 先按大字试，放不下再逐级缩
    for (; fs > 22; fs -= 1) {
      const need = padY * 2 + av + g1 + Math.max(...qs.map(q => linesOf(q.text, textW, fs))) * fs * lh + 10 + starS;   // 末尾留五星行
      if (need <= cardMax) break;
    }
    const fixed = padY * 2 + av + g1;
    const maxLines = Math.max(1, Math.floor((cardMax - fixed - 10 - starS) / (fs * lh)));
    const xJit = wide ? [-8, 7, -4] : [-6, 5], rot = wide ? [-1.3, 1.1, -0.7] : [-1.2, 1.0], yOff = wide ? [0, yStep, yStep * 0.5] : [0, yStep];
    const hs = qs.map((q, i) => Math.round(fixed + Math.min(maxLines, linesOf(q.text, textW, fs)) * fs * lh + (i === hi ? 10 + starS : 0)));
    const colH = Array(cols).fill(0), cur = Array(cols).fill(0); hs.forEach((h, i) => { colH[i % cols] += h + gap; });
    const yBase = Math.max(10, Math.round((areaH - Math.max(...colH.map((h, c) => h - gap + yOff[c]))) / 2));   // 整墙竖向居中
    inner = head + `<div id="ar-wall" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${areaH}px">` + qs.map((q, i) => {
      const c = i % cols, ln = Math.min(maxLines, linesOf(q.text, textW, fs));
      const hgt = hs[i];
      const x = jit + c * (colW + colGap) + xJit[c], y = yBase + yOff[c] + cur[c];
      cur[c] += hgt + gap;
      return `<div class="ar-card ar-rc${i === hi ? ' is-hi' : ''}" id="ar-rc-${i}" style="position:absolute;left:${x}px;top:${y}px;width:${colW}px;padding:${padY}px ${padX}px;opacity:0;z-index:${i === hi ? 30 : 5 + i}">
        <div style="display:flex;align-items:center;gap:14px;min-width:0">
          ${avatar(ctx, q, i, av)}
          <div style="flex:1;min-width:0;font-size:${nameFs}px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(q.by || '匿名用户')}</div>
          ${q.stars && i !== hi ? `<span class="ar-qstars ar-star" style="gap:2px">${STAR(starS - 8).repeat(q.stars)}</span>` : ''}
        </div>
        <div class="ar-rc-text" style="margin-top:${g1}px;font-size:${fs}px;line-height:${lh};-webkit-line-clamp:${ln}">${esc(q.text)}</div>
        ${i === hi ? `<div class="ar-qstars ar-rc-stars" id="ar-stars" style="margin-top:10px">${Array.from({ length: 5 }, (_, k) => `<span class="ar-star" id="ar-star-${k}" style="opacity:0">${STAR(starS)}</span>`).join('')}</div><i class="ar-rc-ring" id="ar-ring"></i>` : ''}
      </div>`;
    }).join('') + `</div>`;
    css += `.ar-rc-text{color:var(--ink);display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;}
.ar-rc.is-hi{color:var(--ink);}
.ar-rc-ring{position:absolute;inset:-3px;border-radius:inherit;border:3px solid var(--accent);opacity:0;pointer-events:none;box-shadow:0 26px 56px -20px color-mix(in srgb,var(--accent) 60%,transparent);}
#ar-qmark,#ar-qby,.ar-rc-stars .ar-star{opacity:0;}`;
    const t0 = d.title ? 0.45 : 0.25;
    js = headerJS(0.1) + qs.map((_, i) => `tl.fromTo('#ar-rc-${i}',{opacity:0,y:38,scale:.94,rotation:0},{opacity:1,y:0,scale:1,rotation:${rot[i % cols]},duration:.65,ease:'expo.out'},${F(t0 + i * 0.12)});`).join('\n');
    const tL = t0 + (qs.length - 1) * 0.12 + 0.7;
    js += `tl.to('#ar-rc-${hi}',{y:-16,scale:1.05,duration:.6,ease:'back.out(1.4)'},${F(tL)});tl.fromTo('#ar-ring',{opacity:0},{opacity:1,duration:.4},${F(tL + 0.1)});` +
      Array.from({ length: 5 }, (_, k) => `tl.fromTo('#ar-star-${k}',{opacity:0,scale:.2,y:8},{opacity:1,scale:1,y:0,duration:.38,ease:'back.out(2.8)'},${F(tL + 0.28 + k * 0.07)});`).join('');
  } else if (style === 'post') {
    // 社媒帖子卡：头像位 + 昵称 + 正文（短语高亮），随后斜贴纸"啪"地拍上结论
    const hi = hiOf(quotes.length), q = quotes[hi];
    const { html, plain } = rich(q.text, typeof o.highlight === 'string' ? o.highlight : '');
    const head = d.title ? header({ ...o, data: d, P }, { size: P ? 52 : 60 }) : '';
    const headH = d.title ? (P ? 140 : 150) : 0, areaH = H - headH;
    const cardW = Math.min(W - (P ? 12 : 96), P ? 956 : 1000), padX = P ? 36 : 48, padY = P ? 34 : 44, av = P ? 78 : 90, nameFs = P ? 30 : 34, lh = 1.45;
    const textW = cardW - padX * 2, maxCardH = areaH - (P ? 96 : 116);
    let fs = P ? 36 : 40, lines = 1, cardH = maxCardH;
    for (; fs >= 24; fs -= 2) {
      lines = linesOf(plain, textW, fs);
      cardH = padY * 2 + av + 22 + lines * fs * lh + 24 + 40;
      if (cardH <= maxCardH) break;
    }
    cardH = Math.min(maxCardH, Math.round(cardH));
    const sf = Math.min(P ? 60 : 68, fitPx(stamp, cardW * 0.86 - 72, P ? 60 : 68, 30)), spX = Math.round(sf * 0.55), spY = Math.round(sf * 0.3);
    const stickW = Math.round(vis(stamp) * sf * 1.06 + spX * 2), over = P ? 30 : 34;
    inner = head + `<div class="ar-card ar-post" id="ar-post" style="position:absolute;left:${Math.round((W - cardW) / 2)}px;top:${headH + Math.max(18, Math.round((areaH - cardH - over) / 2))}px;width:${cardW}px;height:${cardH}px;padding:${padY}px ${padX}px;opacity:0">
      <div style="display:flex;align-items:center;gap:18px">
        <span id="ar-pav" style="opacity:0">${avatar(ctx, q, hi, av, { single: true, key: 'post-avatar' })}</span>
        <div style="min-width:0">
          <div id="ar-pname" style="font-size:${nameFs}px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0">${esc(q.by || '匿名用户')}</div>
          <div id="ar-pmeta" style="margin-top:4px;font-size:24px;color:var(--muted);opacity:0">${q.stars ? `<span class="ar-qstars" style="gap:3px">${STAR(22).repeat(q.stars)}</span>` : '公开评价'}</div>
        </div>
        <span id="ar-pmore" style="margin-left:auto;color:var(--muted);opacity:0">${icon('message', 30, 2.2)}<i style="display:inline-block;width:22px"></i>${icon('send', 30, 2.2)}</span>
      </div>
      <div class="ar-ptext" id="ar-ptext" style="margin-top:22px;font-size:${fs}px;line-height:${lh};color:var(--ink)">${html}</div>
      <div style="position:absolute;left:${padX}px;right:${padX}px;bottom:${padY - 12}px;height:2px;background:var(--lm-line);opacity:.7"></div>
    </div>
    ${stamp ? `<div id="ar-sticker-wrap" style="position:absolute;left:${Math.round((W - cardW) / 2 + cardW - stickW + over)}px;top:${headH + Math.max(18, Math.round((areaH - cardH - over) / 2)) + cardH - sf * 0.62}px;width:${stickW}px">
      ${[-104, -78, -52, -28, 12].map((a, k) => `<i class="ar-spark" id="ar-spark-${k}" style="left:${stickW * 0.5 + Math.cos(a * Math.PI / 180) * (stickW * 0.62)}px;top:${Math.sin(a * Math.PI / 180) * (sf * 1.5) + sf * 0.9}px"></i>`).join('')}
      <div class="ar-sticker" id="ar-sticker" style="padding:${spY}px ${spX}px;font-size:${sf}px">${esc(stamp)}</div>
    </div>` : ''}`;
    css += `.ar-ptext{font-weight:500;letter-spacing:-.01em;}
.ar-sticker{position:relative;display:inline-flex;align-items:center;justify-content:center;border-radius:18px;background:var(--accent);color:var(--accent-ink);font-weight:800;letter-spacing:.06em;line-height:1.1;white-space:nowrap;box-shadow:0 0 0 8px var(--surface),var(--shadow);opacity:0;}
.ar-spark{position:absolute;width:7px;height:${Math.round(sf * 0.55)}px;border-radius:4px;background:var(--accent);transform-origin:50% 50%;opacity:0;margin-left:-3px;margin-top:${-Math.round(sf * 0.28)}px;z-index:2;}`;
    const n = Math.max(1, splitChars(plain).length), st = Math.min(0.03, 1.0 / n);
    const tS = 0.5 + 0.4 + n * st + 0.5;
    js = headerJS(0.1) +
      `tl.fromTo('#ar-post',{opacity:0,y:40,scale:.96},{opacity:1,y:0,scale:1,duration:.7,ease:'expo.out'},0.2);` +
      `tl.fromTo('#ar-pav',{opacity:0,scale:.4},{opacity:1,scale:1,duration:.45,ease:'back.out(2.2)'},0.5);` +
      `tl.fromTo('#ar-pname,#ar-pmeta,#ar-pmore',{opacity:0,y:8},{opacity:1,y:0,duration:.4,ease:'expo.out',stagger:.07},0.55);` +
      `tl.fromTo('#ar-ptext .ar-ch',{opacity:0,y:12},{opacity:1,y:0,duration:.4,ease:'expo.out',stagger:${F(st)}},0.7);` +
      (stamp ? `tl.fromTo('#ar-sticker',{opacity:0,scale:2.6,rotation:-26},{opacity:1,scale:1,rotation:-9,duration:.24,ease:'power4.in'},${F(tS)});` +
        `tl.to('#ar-sticker',{scale:.94,duration:.07,ease:'power2.in'},${F(tS + 0.24)}).to('#ar-sticker',{scale:1,duration:.45,ease:'elastic.out(1.1,.5)'},${F(tS + 0.31)});` +
        `tl.to('#ar-post',{scale:.985,duration:.07,ease:'power2.in'},${F(tS + 0.24)}).to('#ar-post',{scale:1,duration:.4,ease:'elastic.out(1,.5)'},${F(tS + 0.31)});` +
        [-104, -78, -52, -28, 12].map((a, k) => `tl.fromTo('#ar-spark-${k}',{opacity:0,scale:.2,rotation:${a + 90}},{opacity:1,scale:1,duration:.1,ease:'power3.out'},${F(tS + 0.24)}).to('#ar-spark-${k}',{opacity:0,scale:1.5,duration:.26,ease:'power2.out'},${F(tS + 0.36)});`).join('') : '');
  } else {
    // 人物卡：头像位 + 名字 + 四枚特质章依次盖章，最后盖下 stamp 结论
    const q0 = quotes[0], traits = quotes.slice(0, 4).map(q => q.text);
    const name = String(d.title || q0.by || '人物'), role = String(d.title ? q0.by : '').trim();
    const pw = Math.min(W - 12, P ? 956 : 1240), pad = P ? 36 : 48, tGap = P ? 14 : 18;
    const cols = 2, cellGap = P ? 14 : 18;
    let cardH = 0, A = 0, nameFs = 0, roleFs = P ? 28 : 30, trFs = P ? 32 : 36, cellH = P ? 92 : 96;
    if (P) {
      A = Math.min(240, Math.round((H - 2 * pad - 420) * 0.8)); A = Math.max(150, A);
      nameFs = fitPx(name, pw - 2 * pad, 64, 34); roleFs = role ? Math.min(roleFs, fitPx(role, pw - 2 * pad, roleFs, 22)) : 0;
      cardH = pad * 2 + A + 18 + nameFs * 1.15 + (role ? 10 + roleFs * 1.3 : 0) + 28 + 2 * cellH + tGap + 16;
    } else {
      nameFs = fitPx(name, pw - 2 * pad - 380, 68, 34);
      const rightH = nameFs * 1.12 + (role ? 10 + roleFs * 1.3 : 0) + 28 + 2 * cellH + tGap;
      A = Math.max(180, Math.min(360, Math.round(H - 2 * pad - 70), rightH));
      cardH = pad * 2 + Math.max(A, rightH);
    }
    cardH = Math.min(H - 24, cardH);
    const leftX = P ? (pw - A) / 2 : pad, leftY = P ? pad : pad + Math.round((cardH - 2 * pad - A) / 2);
    const colX = P ? pad : pad + A + 44, colW = P ? pw - 2 * pad : pw - colX - pad;
    const cellW = Math.floor((colW - cellGap) / 2 - 6);
    trFs = Math.min(trFs, ...traits.map(t => fitPx(t, cellW - 52, trFs, 22)));
    const blockTop = P ? pad + A + 18 : leftY + Math.max(0, Math.round((A - (nameFs * 1.12 + (role ? 10 + roleFs * 1.3 : 0) + 28 + 2 * cellH + tGap)) / 2));
    const top = Math.round((H - cardH) / 2 - (P ? 0 : 16)), left = Math.round((W - pw) / 2);
    const sfx = P ? 60 : 68, sfs = Math.min(sfx, fitPx(stamp, pw * 0.7, sfx, 30)), spX = Math.round(sfs * 0.55), spY = Math.round(sfs * 0.28);
    const stickW = Math.round(vis(stamp) * sfs * 1.06 + spX * 2), rotT = [-5, 4, -3, 5];
    inner = `<div class="ar-panel ar-pcard" id="ar-pcard" style="position:absolute;left:${left}px;top:${top}px;width:${pw}px;height:${Math.round(cardH)}px;opacity:0">
      <div id="ar-portrait" style="position:absolute;left:${leftX}px;top:${leftY}px;opacity:0">${avatar(ctx, { ...q0, by: name }, 0, A, { single: true, radius: P ? '50%' : '30px', key: 'portrait' })}</div>
      <div id="ar-pname" style="position:absolute;left:${colX}px;top:${blockTop}px;width:${colW}px;font-size:${nameFs}px;font-weight:800;line-height:1.12;letter-spacing:-.03em;color:var(--ink);${P ? 'text-align:center;' : ''}">${lmWords(name, { cls: 'lm-w ar-nw', accentLast: 1 })}</div>
      ${role ? `<div id="ar-prole" style="position:absolute;left:${colX}px;top:${Math.round(blockTop + nameFs * 1.12 + 10)}px;width:${colW}px;font-size:${roleFs}px;line-height:1.3;color:var(--muted);opacity:0;${P ? 'text-align:center;' : ''}">${esc(role)}</div>` : ''}
      <div style="position:absolute;left:${colX - 6}px;top:${Math.round(blockTop + nameFs * 1.12 + (role ? 10 + roleFs * 1.3 : 0) + 28)}px;width:${colW}px;display:grid;grid-template-columns:repeat(2,${cellW + 6}px);gap:${tGap}px ${cellGap}px">
        ${traits.map((t, i) => `<div style="height:${cellH}px;display:grid;place-items:center"><span class="ar-trait" id="ar-tr-${i}" style="font-size:${trFs}px">${esc(t)}</span></div>`).join('')}
      </div>
      ${stamp ? `<div class="ar-sticker ar-final" id="ar-stamp" style="left:${P ? Math.round((pw - stickW) / 2) : pw - stickW + 30}px;top:${Math.round(cardH - sfs * 0.62)}px;padding:${spY}px ${spX}px;font-size:${sfs}px">${esc(stamp)}</div>` : ''}
    </div>`;
    css += `.ar-nw{display:inline-block;}
.ar-trait{display:inline-block;padding:10px 22px;border:3px solid var(--accent);border-radius:14px;color:var(--lm-card-acc);font-weight:800;letter-spacing:.06em;line-height:1.15;white-space:nowrap;background:color-mix(in srgb,var(--accent) 10%,var(--surface));box-shadow:0 8px 18px -8px color-mix(in srgb,var(--accent) 55%,transparent);opacity:0;}
.ar-sticker{position:absolute;display:inline-flex;align-items:center;justify-content:center;border-radius:18px;background:var(--accent);color:var(--accent-ink);font-weight:800;letter-spacing:.06em;line-height:1.1;white-space:nowrap;box-shadow:0 0 0 8px var(--surface),var(--shadow);opacity:0;z-index:5;}`;
    const nName = Math.max(1, [...name].length), t0 = 0.15;
    js = `tl.fromTo('#ar-pcard',{opacity:0,y:36,scale:.97},{opacity:1,y:0,scale:1,duration:.7,ease:'expo.out'},${t0});` +
      `tl.fromTo('#ar-portrait',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,ease:'back.out(2)'},${F(t0 + 0.3)});` +
      `tl.fromTo('#ar-pname .ar-nw',{opacity:0,y:16},{opacity:1,y:0,duration:.45,ease:'expo.out',stagger:.06},${F(t0 + 0.4)});` +
      (role ? `tl.fromTo('#ar-prole',{opacity:0,y:8},{opacity:1,y:0,duration:.4,ease:'expo.out'},${F(t0 + 0.75)});` : '') +
      traits.map((_, i) => `tl.fromTo('#ar-tr-${i}',{opacity:0,scale:1.9,rotation:${rotT[i] - 9}},{opacity:1,scale:1,rotation:${rotT[i]},duration:.24,ease:'power4.in'},${F(t0 + 0.95 + i * 0.34)});`).join('') +
      traits.map((_, i) => `tl.to('#ar-pcard',{scale:.992,duration:.08,ease:'power2.in'},${F(t0 + 0.95 + i * 0.34 + 0.22)}).to('#ar-pcard',{scale:1,duration:.26,ease:'power2.out'},${F(t0 + 0.95 + i * 0.34 + 0.3)});`).join('') +
      (stamp ? (() => { const t = t0 + 0.95 + traits.length * 0.34 + 0.3; return `tl.fromTo('#ar-stamp',{opacity:0,scale:2.4,rotation:-24},{opacity:1,scale:1,rotation:-8,duration:.26,ease:'power4.in'},${F(t)});tl.to('#ar-pcard',{scale:.986,duration:.08,ease:'power2.in'},${F(t + 0.24)}).to('#ar-pcard',{scale:1,duration:.4,ease:'elastic.out(1,.5)'},${F(t + 0.32)});`; })() : '');
  }
  const D = o.duration || 6.6;
  js += `tl.to({},{duration:.01},${F(D - 0.01)});`;
  return wrap(ctx, L, stage(L, inner), css, js, D, { noAutocentre: true });
}
