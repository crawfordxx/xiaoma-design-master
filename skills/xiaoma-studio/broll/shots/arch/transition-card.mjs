// 转场标题卡：wipe | glitch | pixel | unfold | smash | tiles | ascii（全屏）
import { layout, wrap, baseCSS, esc, lmWords } from './_layout.mjs';

const GLYPHS = '▓▒░#@%&';
export function build(ctx, o) {
  const L = layout(ctx, { presenter: 'none' }), d = o.data || {}, P = L.P;
  const title = d.title || '快不等于清楚', sub = d.sub || '', word = d.word || 'NEXT';
  const { w: W, h: H } = L.box, style = o.style || 'wipe';
  const big = P ? 96 : 132;
  let inner = '', css = baseCSS(o), js = '';
  const titleBlock = (id = 'ar-title') => `<h1 class="ar-title" id="${id}" style="font-size:${big}px;margin:0;line-height:1.08;opacity:0;text-align:center">${esc(title)}</h1>${sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0;text-align:center">${esc(sub)}</p>` : ''}`;
  const showTitle = (at) => `tl.fromTo('#ar-title',{opacity:0,y:24},{opacity:1,y:0,duration:.6,ease:'expo.out'},${at});` + (sub ? `tl.fromTo('#ar-sub',{opacity:0,y:12},{opacity:1,y:0,duration:.5},${(at + 0.2).toFixed(2)});` : '');

  if (style === 'wipe') {
    inner = `<div id="ar-a" style="position:absolute;left:-5%;top:0;width:110%;height:100%;background:var(--accent);transform-origin:0 50%;transform:skewX(-12deg) scaleX(0)"></div><div id="ar-b" style="position:absolute;right:-5%;top:0;width:110%;height:100%;background:var(--ink);transform-origin:100% 50%;transform:skewX(-12deg) scaleX(0)"></div>
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 18 : 26}px">${titleBlock()}</div>`;
    js = `tl.to('#ar-a',{scaleX:1,duration:.5,ease:'power3.inOut'},0.1);tl.to('#ar-b',{scaleX:1,duration:.5,ease:'power3.inOut'},0.1);` +
      `tl.to('#ar-a',{scaleX:0,duration:.6,ease:'power3.inOut'},1.0);tl.to('#ar-b',{scaleX:0,duration:.6,ease:'power3.inOut'},1.0);` + showTitle(1.3);
  } else if (style === 'glitch') {
    inner = `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 18 : 26}px">
      <h1 class="ar-title" style="position:absolute;font-size:${big}px;margin:0;line-height:1.08;opacity:0;color:#ff3b3b;mix-blend-mode:screen" id="ar-r">${esc(title)}</h1>
      <h1 class="ar-title" style="position:absolute;font-size:${big}px;margin:0;line-height:1.08;opacity:0;color:#22ff6a;mix-blend-mode:screen" id="ar-g">${esc(title)}</h1>
      <h1 class="ar-title" style="position:absolute;font-size:${big}px;margin:0;line-height:1.08;opacity:0;color:#3b8bff;mix-blend-mode:screen" id="ar-b2">${esc(title)}</h1>
      ${titleBlock('ar-title')}</div>`;
    const jump = (t, x1, x2) => `tl.set(['#ar-r','#ar-g','#ar-b2'],{opacity:.9},${t});tl.set('#ar-r',{x:${x1}},${t});tl.set('#ar-g',{x:${x2}},${t});tl.set('#ar-b2',{x:${-x1}},${t});`;
    js = jump(0.2, 18, -10) + jump(0.27, -24, 14) + jump(0.34, 10, -18) + jump(0.41, -6, 6) + `tl.set(['#ar-r','#ar-g','#ar-b2'],{opacity:0},0.5);tl.set('#ar-title',{opacity:1},0.5);` + (sub ? `tl.set('#ar-sub',{opacity:1},0.6);` : '') + `tl.fromTo('#ar-title',{scale:1.02},{scale:1,duration:.4},0.5);`;
  } else if (style === 'pixel') {
    const cols = P ? 8 : 14, rows = P ? 14 : 8, cw = W / cols, rh = H / rows;
    inner = `<div id="ar-px" style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)">${Array.from({ length: cols * rows }, (_, i) => `<i class="ar-px" style="background:var(--accent);opacity:0"></i>`).join('')}</div>
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 18 : 26}px">${titleBlock()}</div>`;
    css += `.ar-px{display:block}`;
    js = `tl.to('.ar-px',{opacity:1,duration:.12,stagger:{each:.012,from:(i,t,s)=>((i*7)%s)/s}},0.1);` + showTitle(0.9) + `tl.to('.ar-px',{opacity:0,duration:.2,stagger:{each:.01,from:(i,t,s)=>((i*5)%s)/s}},1.1);`;
  } else if (style === 'unfold') {
    inner = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:${P ? 24 : 32}px">
      <i id="ar-line" style="position:absolute;left:50%;top:50%;width:${W}px;max-width:${P ? 700 : 1100}px;height:3px;background:var(--canvas-ink);transform:translate(-50%,-50%) scaleX(0)"></i>
      <div id="ar-tag" style="position:relative;opacity:0;padding:${P ? 16 : 22}px ${P ? 60 : 90}px;background:var(--canvas-ink);color:var(--bg);font-size:${P ? 40 : 56}px;font-weight:800;letter-spacing:.14em;clip-path:polygon(14px 0,100% 0,calc(100% - 14px) 100%,0 100%);transform:skewX(-6deg)">${esc(word)}</div>
      ${titleBlock()}</div>`;
    js = `tl.to('#ar-line',{scaleX:1,duration:.6,ease:'expo.out'},0.15);tl.to('#ar-line',{scaleY:${P ? 26 : 30},duration:.4,ease:'power3.inOut'},0.8);` + `tl.fromTo('#ar-tag',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.45,ease:'back.out(2)'},0.9);` + `tl.to('#ar-line',{opacity:.15,duration:.3},1.2);` + showTitle(1.3);
  } else if (style === 'smash') {
    inner = `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 18 : 26}px">${titleBlock()}</div>`;
    js = `tl.fromTo('#ar-title',{opacity:0,x:${-W * 0.6},filter:'blur(18px)'},{opacity:1,x:0,filter:'blur(0px)',duration:.55,ease:'power4.out',clearProps:'filter'},0.2);tl.fromTo('#ar-title',{scale:1.06},{scale:1,duration:.3,ease:'back.out(3)'},0.75);` + (sub ? `tl.fromTo('#ar-sub',{opacity:0,scale:.8},{opacity:1,scale:1,duration:.4,ease:'back.out(2.2)'},1.0);` : '');
  } else if (style === 'tiles') {
    const n = 3, cw = W / n, rh = H / n;
    inner = `<div id="ar-tiles" style="position:absolute;inset:0">${Array.from({ length: n * n }, (_, i) => `<i class="ar-tile" style="position:absolute;left:${(i % n) * cw}px;top:${Math.floor(i / n) * rh}px;width:${cw + 1}px;height:${rh + 1}px;background:${i % 2 ? 'var(--accent)' : 'var(--ink)'};opacity:0"></i>`).join('')}</div>
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 18 : 26}px">${titleBlock()}</div>`;
    js = `tl.to('.ar-tile',{opacity:1,duration:.18,stagger:{each:.05,from:'center'}},0.1);` + showTitle(0.9) + `tl.to('.ar-tile',{opacity:0,y:(i)=>(i%2?-40:40),duration:.4,stagger:{each:.03,from:'edges'}},1.2);`;
  } else { // ascii
    const chars = [...title];
    inner = `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 18 : 26}px"><h1 class="ar-title" id="ar-title" style="font-size:${big}px;margin:0;line-height:1.08;display:flex;opacity:1">${chars.map((c, i) => `<span class="ar-ch" id="ar-ch${i}" style="display:inline-block;opacity:0">${esc(c)}</span>`).join('')}</h1>${sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0;text-align:center">${esc(sub)}</p>` : ''}</div>`;
    js = chars.map((c, i) => { const at = +(0.2 + i * 0.08).toFixed(2); return `tl.set('#ar-ch${i}',{opacity:1,textContent:${JSON.stringify(GLYPHS[(i * 3) % GLYPHS.length])}},${at});tl.set('#ar-ch${i}',{textContent:${JSON.stringify(GLYPHS[(i * 5 + 1) % GLYPHS.length])}},${(at + 0.07).toFixed(2)});tl.set('#ar-ch${i}',{textContent:${JSON.stringify(c)}},${(at + 0.14).toFixed(2)});`; }).join('\n') +
      `tl.fromTo('#ar-title',{scale:1.03},{scale:1,duration:.3,ease:'back.out(2)'},${(0.4 + chars.length * 0.08).toFixed(2)});` + (sub ? `tl.fromTo('#ar-sub',{opacity:0},{opacity:1,duration:.5},${(0.6 + chars.length * 0.08).toFixed(2)});` : '');
  }
  return wrap(ctx, L, inner, css, js, o.duration || 5.8);
}
