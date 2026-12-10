// 章节卡：pill | roman | question | orbit | grid | year（全屏，无口播窗）
import { layout, wrap, baseCSS, esc, icon, countUp, lmWords, popIn, landIn, resolveIn } from './_layout.mjs';

const ROMAN = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const toRoman = n => { let r = ''; for (const [v, s] of ROMAN) while (n >= v) { r += s; n -= v; } return r || 'I'; };
const num = s => { const m = String(s ?? '').match(/\d+/); return m ? +m[0] : 2; };

export function build(ctx, o) {
  const L = layout(ctx, { presenter: 'none' }), d = o.data || {}, P = L.P;
  const ch = String(d.chapter ?? '第二章'), title = d.title || '快不等于清楚', sub = d.subtitle || '';
  const { w: W, h: H } = L.box, style = o.style || 'pill';
  const big = P ? 96 : 120, mid = P ? 34 : 38;
  const center = `position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 22 : 28}px;text-align:center`;
  let inner = '', css = baseCSS(o), js = '';
  const words = (t, cls) => lmWords(t, { cls: `${cls} ar-w`, accentLast: 0 });
  const wordsIn = (sel, at, stag = 0.06) => `tl.fromTo(${JSON.stringify(sel)},{opacity:0,y:16,filter:'blur(8px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.45,ease:'expo.out',stagger:${stag},clearProps:'filter'},${at});`;

  if (style === 'pill') {
    inner = `<div style="${center}"><div class="lm-pill ar-pill" id="ar-ch" style="opacity:0;height:${P ? 60 : 66}px;font-size:${P ? 28 : 30}px"><span class="lm-jewel">${icon('book', 20, 2.3, 'var(--accent-ink)')}</span><span>${esc(ch)}</span></div>
      <h1 class="ar-title" id="ar-title" style="font-size:${big}px;margin:0;line-height:1.1">${words(title, 'cw')}</h1>
      <i id="ar-rule" style="display:block;width:${P ? 160 : 200}px;height:8px;border-radius:999px;background:var(--accent);transform-origin:50% 50%;transform:scaleX(0)"></i>
      ${sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0">${esc(sub)}</p>` : ''}</div>`;
    js = popIn('#ar-ch', 0.22, { from: 0.8 }) + wordsIn('.cw', 0.6) + `tl.to('#ar-rule',{scaleX:1,duration:.56,ease:'expo.out'},1.5);` + (sub ? `tl.fromTo('#ar-sub',{opacity:0,y:14},{opacity:1,y:0,duration:.5},1.7);` : '');
  } else if (style === 'roman') {
    const r = toRoman(num(ch));
    inner = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:${P ? 28 : 56}px;flex-direction:${P ? 'column' : 'row'}">
      <div style="width:${P ? 110 : 150}px;height:${P ? 110 : 150}px;border-radius:28px;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;opacity:0" id="ar-ic">${icon(o.icon || 'layers', P ? 56 : 76, 2)}</div>
      <div style="display:flex;flex-direction:column;gap:${P ? 12 : 18}px;align-items:${P ? 'center' : 'flex-start'}">
        <div class="ar-num" id="ar-roman" style="font-size:${P ? 110 : 150}px;color:var(--lm-canvas-acc);opacity:0;letter-spacing:-.02em">${r}</div>
        <h1 class="ar-title" id="ar-title" style="font-size:${P ? 64 : 84}px;margin:0;line-height:1.08;opacity:0">${esc(title)}</h1>
        ${sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0">${esc(sub)}</p>` : ''}</div></div>`;
    js = popIn('#ar-ic', 0.2, { from: 0.6 }) + resolveIn('#ar-roman', 0.5, { dur: 0.6, scale: 1.1 }) + resolveIn('#ar-title', 0.9, { dur: 0.6 }) + (sub ? `tl.fromTo('#ar-sub',{opacity:0,y:12},{opacity:1,y:0,duration:.5},1.4);` : '');
  } else if (style === 'question') {
    inner = `<div style="${center}">
      <div id="ar-frame" style="position:relative;padding:${P ? 44 : 60}px ${P ? 36 : 72}px;border:4px solid var(--accent);border-radius:28px;opacity:0">
        ${[[0,0],[1,0],[0,1],[1,1]].map(([x, y]) => `<i class="ar-bulb" style="position:absolute;${x ? 'right' : 'left'}:-11px;${y ? 'bottom' : 'top'}:-11px;width:18px;height:18px;border-radius:50%;background:var(--accent);box-shadow:0 0 18px var(--accent)"></i>`).join('')}
        <h1 class="ar-title" id="ar-title" style="font-size:${P ? 68 : 92}px;margin:0;line-height:1.15;max-width:${P ? 860 : 1500}px">${lmWords(title, { cls: 'qw ar-w', accentLast: 2 })}</h1></div>
      <div class="ar-num" id="ar-q" style="font-size:${P ? 120 : 170}px;color:var(--accent);opacity:0;position:absolute;right:${P ? 60 : 180}px;bottom:${P ? 120 : 160}px">?</div>
      ${sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0">${esc(sub)}</p>` : ''}</div>`;
    css += `.qw.lm-acc{background:var(--accent);color:var(--accent-ink);padding:0 .12em;border-radius:.15em}`;
    js = `tl.fromTo('#ar-frame',{opacity:0,scale:.9},{opacity:1,scale:1,duration:.6,ease:'expo.out'},0.2);` + wordsIn('.qw', 0.6, 0.07) + popIn('#ar-q', 1.4, { from: 0.3 }) + (sub ? `tl.fromTo('#ar-sub',{opacity:0},{opacity:1,duration:.5},1.8);` : '') + `tl.fromTo('.ar-bulb',{opacity:.3},{opacity:1,duration:.25,stagger:.1,repeat:1,yoyo:true},0.3);`;
  } else if (style === 'orbit') {
    inner = `<div style="${center}"><div id="ar-card" style="position:relative;padding:${P ? 48 : 64}px ${P ? 56 : 110}px;border:4px solid var(--accent);border-radius:24px;overflow:hidden;opacity:0">
        <i id="ar-glow" style="position:absolute;left:-30%;top:-150%;width:30%;height:400%;background:linear-gradient(90deg,transparent,#fff,transparent);opacity:.9;transform:skewX(-20deg)"></i>
        <div class="ar-kicker" style="margin-bottom:12px">${esc(ch)}</div><h1 class="ar-title" id="ar-title" style="font-size:${big}px;margin:0;line-height:1.1;position:relative">${esc(title)}</h1></div>
      ${sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0">${esc(sub)}</p>` : ''}</div>`;
    js = landIn('#ar-card', 0.2, { dur: 0.6, y: 30 }) + `tl.fromTo('#ar-glow',{left:'-30%'},{left:'130%',duration:1.3,ease:'power2.inOut'},0.9);` + `tl.fromTo('#ar-title',{opacity:0},{opacity:1,duration:.6},0.5);` + (sub ? `tl.fromTo('#ar-sub',{opacity:0,y:12},{opacity:1,y:0,duration:.5},1.6);` : '');
  } else if (style === 'grid') {
    const cur = Math.min(11, Math.max(0, num(ch) - 1));
    const cols = P ? 3 : 4, rows = 3, g = 14, cw = (W - g * (cols - 1)) / cols, rh = Math.min((H - g * (rows - 1)) / rows, P ? 200 : 260);
    inner = `<div id="ar-wall" style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:${g}px;align-content:center">` +
      Array.from({ length: cols * rows }, (_, i) => `<div class="ar-cell ar-card" id="ar-cell${i}" style="height:${rh}px;border-radius:18px;display:flex;align-items:flex-start;justify-content:flex-end;padding:16px;opacity:0"><span class="ar-num" style="font-size:${P ? 30 : 34}px;color:var(--muted)">${String(i + 1).padStart(2, '0')}</span></div>`).join('') + `</div>
      <div id="ar-txt" style="position:absolute;left:${P ? 36 : 120}px;bottom:${P ? 40 : 110}px;opacity:0"><div class="ar-kicker">${esc(ch)}</div><h1 class="ar-title" style="font-size:${P ? 70 : 96}px;margin:0;line-height:1.1;color:var(--canvas-ink);text-shadow:0 2px 30px rgba(0,0,0,.6)">${esc(title)}</h1>${sub ? `<p class="ar-sub">${esc(sub)}</p>` : ''}</div>`;
    js = `tl.fromTo('#ar-wall',{x:${P ? 0 : 160},opacity:0},{x:${P ? 0 : -80},opacity:1,duration:.9,ease:'expo.out'},0.2);tl.to('.ar-cell',{opacity:1,duration:.3,stagger:.02},0.25);` + `tl.to('#ar-wall',{x:0,duration:.8,ease:'power3.inOut'},1.1);` +
      `tl.to('#ar-cell${cur}',{backgroundColor:'var(--accent)',borderColor:'var(--accent)',duration:.4},1.6);tl.to('#ar-cell${cur} span',{color:'var(--accent-ink)',duration:.4},1.6);` +
      `tl.fromTo('#ar-txt',{opacity:0,y:20},{opacity:1,y:0,duration:.6,ease:'expo.out'},1.8);`;
  } else { // year
    const y = num(ch);
    inner = `<div style="${center}">
      <div class="ar-pill lm-pill" id="ar-pill" style="height:${P ? 150 : 180}px;padding:0 ${P ? 44 : 70}px;border-radius:999px;background:var(--ink);color:var(--surface);opacity:0;display:inline-flex;align-items:center"><span class="ar-num" id="ar-year" style="font-size:${P ? 120 : 150}px">0</span></div>
      <div style="position:relative;width:${P ? 900 : 1500}px;height:80px;opacity:0" id="ar-ruler">${Array.from({ length: 11 }, (_, i) => `<i style="position:absolute;left:${i * 10}%;top:${i % 5 === 0 ? 18 : 30}px;width:3px;height:${i % 5 === 0 ? 36 : 22}px;background:var(--muted);border-radius:2px"></i>`).join('')}<i id="ar-needle" style="position:absolute;left:0;top:0;width:6px;height:70px;background:var(--accent);border-radius:3px;box-shadow:0 0 20px var(--accent)"></i></div>
      <h1 class="ar-title" id="ar-title" style="font-size:${P ? 56 : 72}px;margin:0;opacity:0">${esc(title)}</h1>
      ${sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0">${esc(sub)}</p>` : ''}</div>`;
    js = popIn('#ar-pill', 0.2, { from: 0.7, dur: 0.5 }) + countUp('ar-year', y, 0.4, { dur: 1.3 }) + `tl.fromTo('#ar-ruler',{opacity:0},{opacity:1,duration:.4},0.6);tl.fromTo('#ar-needle',{left:'0%'},{left:'${Math.min(100, Math.max(0, (y - 2015) * 10))}%',duration:1.2,ease:'power3.inOut'},0.8);` + resolveIn('#ar-title', 1.6, { dur: 0.6 }) + (sub ? `tl.fromTo('#ar-sub',{opacity:0,y:12},{opacity:1,y:0,duration:.5},1.9);` : '');
  }
  return wrap(ctx, L, inner, css, js, o.duration || 6.8);
}
