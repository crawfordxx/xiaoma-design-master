import { lmCSS, esc } from './_lm-kit.mjs';

export const meta = {
  zh: '人后大标题',
  category: '口播叠加',
  beats: ['presenter', 'takeaway'],
  description: '巨型标题从口播人物身后冲出，落在头部两侧。',
  id: 'type-behind-subject',
  needsMatte: true,
  nameEn: 'Title Behind Subject',
  group: 'type',
  duration: 6.8,
};

export const defaults = {
  title: '一说就懂',
};

const faceAt = (z, f, w, h, pos) => {
  if (!z) return { x: w / 2, y: h * 0.42, sw: w, sh: h };
  const s = Math.max(w / z.width, h / z.height);
  const sw = z.width * s;
  const sh = z.height * s;
  const [px, py] = pos.split(' ').map(parseFloat);
  return { x: ((w - sw) * px) / 100 + sw * f.x, y: ((h - sh) * py) / 100 + sh * f.y, sw, sh };
};

const units = s =>
  [...String(s || '')].reduce(
    (u, c) => u + (c === ' ' ? 0.28 : /[A-Z0-9]/.test(c) ? 0.64 : /[a-z]/.test(c) ? 0.54 : 0.44),
    0
  );

const splitTitle = t => {
  const w = t.split(/\s+/).filter(Boolean);
  if (w.length > 1) {
    let best = 1;
    let diff = 1e9;
    for (let i = 1; i < w.length; i++) {
      const d = Math.abs(units(w.slice(0, i).join(' ')) - units(w.slice(i).join(' ')));
      if (d < diff) {
        diff = d;
        best = i;
      }
    }
    return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
  }
  const c = [...t];
  if (c.length < 2) return [t];
  const h = Math.ceil(c.length / 2);
  return [c.slice(0, h).join(''), c.slice(h).join('')];
};

export default function build({ data: raw = {}, media, poster, images = {}, esc: e = esc, theme = {}, portrait, width: W = 1920, height: H = 1080, safe, frame, mediaSize, focus }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });

  const mode = P ? 'stack' : 'gap';
  const maxFs = P ? 210 : 380;
  const margin = P ? S.side : 110;
  const pos = typeof frame === 'function' ? frame(W, H, { x: 0.5, y: 0.44 }) : '50% 34%';
  const F = faceAt(mediaSize, focus || { x: 0.5, y: 0.4 }, W, H, pos);
  const title = String(d.title ?? '').trim() || defaults.title;
  const parts = splitTitle(title);
  const matte = images['presenter-matte'] || '';

  // Upright geometric Inter SVG text (zero skewX, zero Smiley Sans)
  const makeText = (s, x, y, anchor, fs, room) =>
    `<text class="bs-tline" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" data-room="${room.toFixed(1)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" font-size="${fs.toFixed(1)}">${e(s)}</text>`;

  let svgInner = '';
  if (mode === 'gap' && parts.length === 2) {
    const g = [F.x - 0.145 * F.sw, F.x + 0.145 * F.sw];
    const base = F.y + 0.14 * F.sh;
    const side = [Math.max(180, g[0] - margin), Math.max(180, W - margin - g[1])];
    const u = parts.map(units);
    const fs = Math.min(maxFs, ...u.map((v, i) => side[i] / (Math.max(0.5, v) * 0.56)));
    svgInner =
      makeText(parts[0], g[0], base, 'end', fs, side[0]) +
      makeText(parts[1], g[1], base, 'start', fs, side[1]);
  } else {
    const lines = mode === 'gap' ? [title] : parts;
    const avail = W - 2 * margin;
    const base = mode === 'gap' ? F.y + 0.14 * F.sh : Math.max(S.top + 180, F.y - 0.145 * F.sh + 14);
    const room = Math.max(160, base - (S.top + 12));
    const fs = Math.min(
      maxFs,
      room / (lines.length * 0.86 + (lines.length - 1) * 0.2),
      ...lines.map(s => avail / (Math.max(0.5, units(s)) * 0.56))
    );
    svgInner = lines
      .map((s, i) => makeText(s, W / 2, base - (lines.length - 1 - i) * fs * 1.04, 'middle', fs, avail))
      .join('');
  }

  // CRITICAL: Preserve natural presenter base + WebM alpha matte foreground with ZERO color/grayscale filters!
  const plate = media
    ? `<video id="behind-base" class="bs-vid" src="${e(media)}" ${poster ? `poster="${e(poster)}"` : ''} muted playsinline loop preload="auto" data-start="0" data-duration="6.8" data-track-index="0"></video><div class="bs-tint"></div>`
    : (poster
      ? `<img id="behind-base" class="bs-vid" src="${e(poster)}" alt="Presenter" /><div class="bs-tint"></div>`
      : '');
  const front = matte
    ? `<video id="behind-matte" class="bs-vid bs-front" src="${e(matte)}" muted playsinline loop preload="auto" data-start="0" data-duration="6.8" data-track-index="1"></video>`
    : '';
  const hasFootage = Boolean(media || poster);

  return {
    duration: 6.8,
    noAutocentre: true,
    html: `
<div class="lm-root bs-root">
  ${plate}
  <div id="behind-title" class="bs-title" data-layout-allow-occlusion>
    <svg role="img" aria-label="${e(title)}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      ${svgInner}
    </svg>
  </div>
  ${front}
</div>`,
    css: `
${lmCSS(theme)}
.bs-root{position:absolute;inset:0;overflow:hidden;}
.bs-vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos};display:block;}
.bs-tint{
  position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 90% at 50% 44%,rgba(8,10,16,0.22),rgba(8,10,16,0.48) 100%);
}
.bs-title{
  position:absolute;inset:0;z-index:2;
  color:${hasFootage ? '#F8FAFC' : 'var(--canvas-ink)'};
  transform-origin:${((F.x / W) * 100).toFixed(1)}% ${((F.y / H) * 100).toFixed(1)}%;
  opacity:0;
}
.bs-title svg{display:block;overflow:visible;}
.bs-tline{
  fill:currentColor;
  font-family:"Inter",-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans SC",sans-serif;
  font-style:normal;font-weight:800;letter-spacing:-0.04em;
  ${hasFootage ? 'filter:drop-shadow(0 18px 40px rgba(0,0,0,0.42));' : ''}
}
.bs-front{z-index:4;pointer-events:none;}
`,
    js: `
const lines=[...document.querySelectorAll('#behind-title text')];
function fitTitle(){
  if(!lines.length)return;
  const nat=lines.map(t=>{t.setAttribute('x',t.dataset.x);return t.getComputedTextLength()||1;});
  const r=Math.min(1,...lines.map((t,i)=>Number(t.dataset.room)/nat[i]));
  lines.forEach(t=>{
    t.setAttribute('x',(Number(t.dataset.x)/r).toFixed(1));
    t.setAttribute('transform','scale('+r.toFixed(4)+' 1)');
  });
}
fitTitle();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitTitle);
tl.fromTo('#behind-title',{scale:0.78,opacity:0,filter:'blur(16px)'},{scale:1.02,opacity:1,filter:'blur(0px)',duration:0.46,ease:'expo.out',clearProps:'filter'},0.82);
tl.to('#behind-title',{scale:1,duration:0.34,ease:'power2.out'},1.28);
`,
  };
}
