// 动态文字：keyword | marker | term | quote | statement | verdict | stat | bilingual | typed
import { layout, wrap, baseCSS, esc, icon, countUp, lmWords, popIn, landIn, resolveIn } from './_layout.mjs';

const FALLBACK = { kicker: '结论', title: '快不等于清楚', sub: '一次小的时间测试', term: '幸存者偏差', definition: '只看到活下来的，没看到倒下的', quote: '把一件事做完，比开三件事更有价值。', by: '示例 · 2024', before: '多做一点。', after: '做完一件有用的事。' };
const wordSpans = (text, cls) => lmWords(text, { cls: `${cls} ar-w` });

export function build(ctx, o) {
  const L = layout(ctx, o), d = { ...FALLBACK, ...(o.data || {}) }, P = L.P;
  const style = o.style || 'keyword';
  const { w: W, h: H } = L.box;
  const center = (innerH) => `position:absolute;left:0;top:50%;width:${W}px;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P ? 22 : 28}px;text-align:center`;
  let inner = '', css = baseCSS(o), js = '';
  const big = P ? 88 : 112, mid = P ? 44 : 52, small = P ? 28 : 32;
  const wordsIn = (sel, at, stag = 0.08) => `tl.fromTo(${JSON.stringify(sel)},{opacity:0,y:18,filter:'blur(10px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.5,ease:'expo.out',stagger:${stag},clearProps:'filter'},${at});`;

  if (style === 'keyword') {
    inner = `<div style="${center()}">${d.kicker ? `<div class="ar-kicker" style="opacity:0">${esc(d.kicker)}</div>` : ''}
      <h1 class="ar-title" style="font-size:${big}px;margin:0;line-height:1.15;display:flex;flex-wrap:wrap;justify-content:center;gap:0 .25em">${wordSpans(d.title, 'kw')}</h1>
      ${d.sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0">${esc(d.sub)}</p>` : ''}</div>`;
    css += `.kw{display:inline-block;position:relative;padding:.04em .12em;border-radius:.18em;} .kw:nth-last-child(-n+2){background:var(--accent);color:var(--accent-ink);} .kw:nth-last-child(2){border-radius:.18em 0 0 .18em;padding-left:.22em} .kw:last-child{border-radius:0 .18em .18em 0;padding-right:.22em}`;
    js = wordsIn('.kw', 0.25, 0.09) + `tl.fromTo('.kw:nth-last-child(-n+2)',{scale:1.4},{scale:1,duration:.4,ease:'back.out(2.4)',stagger:.05},0.95);` + (d.sub ? `tl.fromTo('#ar-sub',{opacity:0,y:14},{opacity:1,y:0,duration:.5},1.25);` : '') + (d.kicker ? `tl.fromTo('.ar-kicker',{opacity:0},{opacity:1,duration:.4},0.1);` : '');
  } else if (style === 'marker') {
    inner = `<div style="${center()}">
      <div class="ar-panel" style="padding:${P ? 36 : 48}px ${P ? 32 : 56}px;max-width:${W}px;opacity:0" id="ar-card">
        <div style="font-size:${P ? 110 : 150}px;line-height:.6;color:var(--lm-card-acc);font-family:Georgia,serif">“</div>
        <p style="font-size:${P ? 44 : 56}px;line-height:1.3;font-weight:650;color:var(--ink);margin:6px 0 0;text-wrap:balance">${esc(d.title)}<mark id="ar-mark" style="background:transparent;color:inherit;padding:0 .1em;border-radius:4px;position:relative">${esc(d.sub || '')}</mark></p>
        ${d.by ? `<div class="ar-foot" style="margin-top:18px;color:var(--muted)">${esc(d.by)}</div>` : ''}
      </div></div>`;
    css += `#ar-mark{background-image:linear-gradient(transparent,transparent);background-repeat:no-repeat;background-size:0% 70%;background-position:0 70%;}`;
    js = landIn('#ar-card', 0.2, { dur: 0.7, y: 40 }) + `tl.fromTo('#ar-mark',{backgroundSize:'0% 70%'},{backgroundSize:'100% 70%',duration:.7,ease:'power2.inOut'},1.1);` + `tl.set('#ar-mark',{backgroundImage:'linear-gradient(color-mix(in srgb,var(--warn) 55%,transparent),color-mix(in srgb,var(--warn) 55%,transparent))'},1.1);`;
  } else if (style === 'term') {
    inner = `<div style="${center()}">
      <div class="ar-term" id="ar-term" style="font-size:${P ? 110 : 150}px;font-weight:800;letter-spacing:-.04em;line-height:1;color:var(--canvas-ink);opacity:0">${esc(d.term)}</div>
      <div style="border:3px dashed var(--accent);border-radius:20px;padding:${P ? 22 : 28}px ${P ? 28 : 40}px;max-width:${W * 0.9}px;opacity:0" id="ar-def"><div style="font-size:${P ? 26 : 28}px;color:var(--accent);font-weight:700;margin-bottom:8px">大白话</div><div style="font-size:${P ? 36 : 42}px;line-height:1.35;color:var(--ink);text-wrap:balance">${esc(d.definition)}</div></div>
      ${d.title ? `<div class="ar-sub" id="ar-sub" style="opacity:0">${esc(d.title)}</div>` : ''}</div>`;
    js = resolveIn('#ar-term', 0.2, { dur: 0.7, scale: 1.12 }) + popIn('#ar-def', 0.9, { dur: 0.5, from: 0.8 }) + (d.title ? `tl.fromTo('#ar-sub',{opacity:0},{opacity:1,duration:.5},1.4);` : '');
  } else if (style === 'quote') {
    inner = `<div style="${center()}">
      <div style="display:flex;gap:${P ? 20 : 32}px;align-items:flex-start;max-width:${W}px;opacity:0" id="ar-q">
        <div style="font-size:${P ? 170 : 230}px;line-height:.75;color:var(--accent);font-family:Georgia,'Songti SC',serif;flex:none;margin-top:.05em">“</div>
        <div><p style="font-size:${P ? 46 : 60}px;line-height:1.25;font-weight:650;color:var(--canvas-ink);letter-spacing:-.02em;text-wrap:balance">${esc(d.quote)}</p>
        <div style="width:80px;height:6px;background:var(--accent);border-radius:3px;margin:${P ? 20 : 28}px 0 12px;transform-origin:0 50%;transform:scaleX(0)" id="ar-rule"></div>
        <div class="ar-foot" id="ar-by" style="opacity:0">${esc(d.by)}</div></div></div></div>`;
    js = landIn('#ar-q', 0.2, { dur: 0.8, y: 40 }) + `tl.to('#ar-rule',{scaleX:1,duration:.5,ease:'expo.out'},1.1);tl.fromTo('#ar-by',{opacity:0,x:-16},{opacity:1,x:0,duration:.5},1.3);`;
  } else if (style === 'statement') {
    inner = `<div style="${center()}">${d.kicker ? `<div class="ar-kicker" style="opacity:0">${esc(d.kicker)}</div>` : ''}<h1 class="ar-title" style="font-size:${big}px;margin:0;line-height:1.12">${wordSpans(d.title, 'sw')}</h1>${d.sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0">${esc(d.sub)}</p>` : ''}</div>`;
    js = wordsIn('.sw', 0.25, 0.07) + (d.sub ? `tl.fromTo('#ar-sub',{opacity:0,y:12},{opacity:1,y:0,duration:.5},1.1);` : '') + (d.kicker ? `tl.fromTo('.ar-kicker',{opacity:0},{opacity:1,duration:.4},0.1);` : '');
  } else if (style === 'verdict') {
    inner = `<div style="${center()}">
      <div class="ar-card" id="ar-before" style="display:flex;align-items:center;gap:18px;padding:${P ? 18 : 26}px ${P ? 28 : 40}px;border-radius:16px;opacity:0"><span style="width:${P ? 40 : 48}px;height:${P ? 40 : 48}px;border-radius:50%;background:var(--neg);color:#fff;display:grid;place-items:center;flex:none">${icon('cross', P ? 24 : 28, 3.2)}</span><span id="ar-btxt" style="font-size:${P ? 40 : 50}px;font-weight:700;color:var(--ink);position:relative">${esc(d.before)}</span></div>
      <div class="ar-card" id="ar-after" style="display:flex;align-items:center;gap:18px;padding:${P ? 22 : 30}px ${P ? 28 : 40}px;border-radius:18px;border:3px solid var(--accent);opacity:0;transform:scale(.94)"><span style="width:${P ? 44 : 52}px;height:${P ? 44 : 52}px;border-radius:50%;background:var(--pos);color:#fff;display:grid;place-items:center;flex:none">${icon('check', P ? 26 : 30, 3.2)}</span><span style="font-size:${P ? 44 : 56}px;font-weight:800;color:var(--ink)">${esc(d.after)}</span></div>
      <div class="ar-tag" id="ar-tag" style="opacity:0">${esc(d.sub || '改后')}</div></div>`;
    css += `#ar-btxt::after{content:"";position:absolute;left:-4px;right:-4px;top:50%;height:5px;background:var(--neg);border-radius:3px;transform:scaleX(0);transform-origin:0 50%}`;
    js = landIn('#ar-before', 0.2, { dur: 0.6, y: 30 }) + `tl.to('#ar-btxt::after',{scaleX:1,duration:.4},0.9);` + `tl.to('#ar-btxt',{'--x':1,duration:.01},0.9);` +
      `tl.to('#ar-before',{scale:.8,opacity:.45,y:-20,duration:.5,ease:'power3.inOut'},1.3);` + landIn('#ar-after', 1.5, { dur: 0.6, y: 40 }) + popIn('#ar-tag', 2.1, { from: 0.5 });
    // ::after 不能直接被 GSAP 选中：用 CSS 变量驱动
    css = css.replace(`#ar-btxt::after{content:"";position:absolute;left:-4px;right:-4px;top:50%;height:5px;background:var(--neg);border-radius:3px;transform:scaleX(0);transform-origin:0 50%}`, `#ar-btxt::after{content:"";position:absolute;left:-4px;right:-4px;top:50%;height:5px;background:var(--neg);border-radius:3px;transform:scaleX(var(--sx,0));transform-origin:0 50%}`);
    js = js.replace(`tl.to('#ar-btxt::after',{scaleX:1,duration:.4},0.9);`, `tl.fromTo('#ar-btxt',{'--sx':0},{'--sx':1,duration:.4},0.9);`).replace(`tl.to('#ar-btxt',{'--x':1,duration:.01},0.9);`, '');
  } else if (style === 'stat') {
    inner = `<div style="${center()}">
      <svg viewBox="0 0 ${W} 200" style="position:absolute;left:0;top:${P ? 18 : 30}%;width:${W}px;height:200px;opacity:.9" aria-hidden="true"><path id="ar-curve" d="M0 170 C ${W * .25} 160, ${W * .35} 60, ${W * .55} 90 S ${W * .8} 20, ${W} 40" fill="none" stroke="var(--accent-2)" stroke-width="5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>
      <div style="position:relative;display:flex;align-items:baseline;gap:12px"><div class="ar-num" id="ar-big" style="font-size:${P ? 200 : 300}px;color:var(--canvas-ink);position:relative"><span id="ar-n">0</span><span style="font-size:${P ? 70 : 90}px;color:var(--lm-canvas-acc)">${esc(d.unit || d.sub || '')}</span><i id="ar-sweep" style="position:absolute;left:0;top:0;bottom:0;width:40%;background:linear-gradient(90deg,transparent,#fff,transparent);opacity:0;mix-blend-mode:overlay"></i></div></div>
      <div style="font-size:${mid}px;font-weight:700;color:var(--canvas-ink)">${esc(d.title)}</div></div>`;
    const statV = (() => { const m = String(d.value ?? d.title ?? '').match(/-?\d+(?:\.\d+)?/); return m ? Number(m[0]) : 42; })();
    js = countUp('ar-n', statV, 0.4, { dur: 1.4, digits: String(statV).includes('.') ? 1 : 0 }) + `tl.fromTo('#ar-sweep',{left:'-40%',opacity:0},{left:'100%',opacity:.9,duration:.9,ease:'power2.inOut'},0.35);tl.to('#ar-sweep',{opacity:0,duration:.2},1.25);tl.fromTo('#ar-curve',{strokeDashoffset:1},{strokeDashoffset:0,duration:1.4,ease:'power2.out'},0.5);`;
  } else if (style === 'bilingual') {
    inner = `<div style="${center()}">
      <div class="ar-panel" style="padding:${P ? 28 : 36}px ${P ? 30 : 48}px;max-width:${W}px;opacity:0" id="ar-top"><div style="font-size:${P ? 24 : 26}px;color:var(--muted);margin-bottom:10px">原话</div><div style="font-size:${P ? 36 : 46}px;line-height:1.3;font-weight:650;color:var(--ink)">${esc(d.quote)}</div></div>
      <div style="max-width:${W}px;opacity:0" id="ar-bot"><div style="font-size:${P ? 24 : 26}px;color:var(--accent);margin-bottom:10px;font-weight:700">白话</div><div style="font-size:${P ? 40 : 50}px;line-height:1.3;font-weight:800;color:var(--canvas-ink);display:inline;background-image:linear-gradient(var(--accent),var(--accent));background-repeat:no-repeat;background-size:0% 8%;background-position:0 95%;transition:none" id="ar-trans">${esc(d.sub)}</div></div>
      ${d.by ? `<div class="ar-foot" id="ar-year" style="opacity:0">${esc(d.by)}</div>` : ''}</div>`;
    js = landIn('#ar-top', 0.2, { dur: 0.6, y: 30 }) + landIn('#ar-bot', 0.9, { dur: 0.6, y: 30 }) + `tl.fromTo('#ar-trans',{backgroundSize:'0% 8%'},{backgroundSize:'100% 8%',duration:.6,ease:'power2.inOut'},1.5);` + (d.by ? `tl.fromTo('#ar-year',{opacity:0},{opacity:1,duration:.4},1.9);` : '');
  } else { // typed
    const chars = [...String(d.title)];
    inner = `<div style="${center()}">${d.kicker ? `<div class="ar-kicker" style="opacity:0">${esc(d.kicker)}</div>` : ''}<h1 class="ar-title" id="ar-typed" style="font-size:${big}px;margin:0;line-height:1.15;min-height:1.2em;letter-spacing:-.02em"></h1>${d.sub ? `<p class="ar-sub" id="ar-sub" style="opacity:0">${esc(d.sub)}</p>` : ''}</div>`;
    js = chars.map((c, i) => `tl.set('#ar-typed',{textContent:${JSON.stringify(chars.slice(0, i + 1).join(''))}},${(0.3 + i * 0.07).toFixed(2)});`).join('\n') + (d.sub ? `tl.fromTo('#ar-sub',{opacity:0,y:10},{opacity:1,y:0,duration:.5},${(0.5 + chars.length * 0.07).toFixed(2)});` : '') + (d.kicker ? `tl.fromTo('.ar-kicker',{opacity:0},{opacity:1,duration:.4},0.1);` : '');
  }
  return wrap(ctx, L, inner, css, js, o.duration || 6.4);
}
