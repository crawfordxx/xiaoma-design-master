// 文档证据：paper | dark | bilingual | card；逐行高亮、红框、引线批注、盖章
import { layout, wrap, header, headerJS, baseCSS, esc, icon, popIn, landIn } from './_layout.mjs';

const DEF = { masthead: '研究报告 · 2026', title: '核心结论', lines: ['样本：1,024 名创作者', '人工精编页面流量高 3.4 倍', '纯 AI 页面跳出率高 41%', '结论：编辑环节不可省略'], highlight: [1], box: 3, callout: { label: '关键数字', note: '3.4 倍来自对照实验' }, stamp: '已核实', translation: ['Sample: 1,024 creators', 'Edited pages: 3.4× traffic', 'Raw AI pages: +41% bounce', 'Editing is not optional'] };

export function build(ctx, o) {
  const L = layout(ctx, o), d = { ...DEF, ...(o.data || {}) }, P = L.P;
  const style = o.style || 'paper';
  const lines = (d.lines || []).slice(0, 6), hl = new Set(d.highlight || []), box = d.box ?? -1;
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0, ch = H - headH;
  const dark = style === 'dark';
  const paperW = Math.min(W, P ? W : 1180), paperX = (W - paperW) / 2, paperY = headH + 10, paperH = ch - 20;
  const lh = Math.min(P ? 110 : 96, (paperH - (P ? 140 : 150)) / lines.length);
  const lineEl = (t, i, cls = '') => `<div class="ar-line ${cls}" id="ar-l${i}" style="position:relative;opacity:0;padding:0 ${P ? 24 : 36}px;min-height:${lh}px;display:flex;align-items:center;font-size:${P ? 34 : 40}px;line-height:1.3;font-weight:${hl.has(i) ? 700 : 500};color:${dark ? 'var(--ink)' : 'var(--ink)'};${box === i ? 'outline:4px solid var(--neg);outline-offset:-6px;border-radius:10px;' : ''}">
      <i class="ar-hlbar" id="ar-h${i}" style="position:absolute;left:${P ? 14 : 22}px;right:${P ? 14 : 22}px;top:18%;bottom:18%;background:color-mix(in srgb,var(--warn) 55%,transparent);border-radius:6px;transform:scaleX(0);transform-origin:0 50%;z-index:-1"></i><span style="position:relative;z-index:1" class="ar-lt">${esc(t)}</span></div>`;
  let inner = '', css = baseCSS(o) + `.ar-doc{position:absolute;left:${paperX}px;top:${paperY}px;width:${paperW}px;height:${paperH}px;opacity:0;box-shadow:var(--shadow);border-radius:${P ? 20 : 24}px;overflow:hidden;display:flex;flex-direction:column}
    .ar-doc-head{padding:${P ? 28 : 34}px ${P ? 24 : 36}px ${P ? 18 : 22}px;border-bottom:2px solid var(--rule);display:flex;justify-content:space-between;align-items:center}
    .ar-doc-body{flex:1;display:flex;flex-direction:column;justify-content:center;gap:${P ? 10 : 14}px;padding:${P ? 20 : 24}px 0}`;
  const paperBg = dark ? 'background:var(--surface);color:var(--ink);border:1px solid var(--rule)' : style === 'card' ? 'background:var(--surface);color:var(--ink);border:var(--border);transform:rotate(-2deg)' : 'background:color-mix(in srgb,var(--surface) 70%,var(--warn) 8%);color:var(--ink);border:1px solid var(--rule)';
  if (style === 'bilingual') {
    const tr = (d.translation || []).slice(0, lines.length);
    inner += `${head}<div class="ar-doc" id="ar-doc" style="${paperBg}"><div class="ar-doc-head"><span class="ar-foot" style="font-weight:700;letter-spacing:.08em">${esc(d.masthead)}</span><span class="lm-pill" style="height:40px;font-size:20px">原文 / 白话</span></div><div class="ar-doc-body">
      ${lines.map((t, i) => `<div class="ar-pair" id="ar-l${i}" style="opacity:0;display:grid;grid-template-columns:1fr 1fr;gap:${P ? 14 : 24}px;padding:0 ${P ? 24 : 36}px"><div style="font-size:${P ? 28 : 34}px;line-height:1.3;font-weight:650;color:var(--ink)">${esc(t)}</div><div style="font-size:${P ? 28 : 34}px;line-height:1.3;color:var(--muted)">${esc(tr[i] || '')}</div></div>`).join('')}</div></div>`;
    css += `.ar-pair>div{padding:10px 14px;border-radius:10px;background:var(--lm-soft);opacity:.55}`;
    let js = headerJS(0.1) + landIn('#ar-doc', 0.2, { dur: 0.7, y: 40 });
    js += lines.map((_, i) => landIn(`#ar-l${i}`, 0.6 + i * 0.3, { dur: 0.4, y: 14 }) + `tl.to('#ar-l${i}>div',{opacity:1,backgroundColor:'color-mix(in srgb,var(--accent) 20%,transparent)',duration:.35,stagger:.15},${(0.8 + i * 0.3).toFixed(2)});`).join('');
    return wrap(ctx, L, inner, css, js, o.duration || 7);
  }
  inner += `${head}<div class="ar-doc" id="ar-doc" style="${paperBg}">
    <div class="ar-doc-head"><span class="ar-foot" style="font-weight:700;letter-spacing:.08em">${esc(d.masthead)}</span><span class="ar-num" style="font-size:${P ? 24 : 26}px;color:var(--muted)">${String(lines.length).padStart(2, '0')} 条</span></div>
    <div class="ar-doc-body">${lines.map((t, i) => lineEl(t, i)).join('')}</div>
    ${d.callout ? `<div class="ar-card" id="ar-co" style="position:absolute;right:${P ? 20 : -60}px;bottom:${P ? 24 : 40}px;width:${P ? 420 : 460}px;opacity:0;padding:${P ? 18 : 22}px ${P ? 22 : 28}px;border:2px solid var(--accent);z-index:5"><div style="font-size:${P ? 28 : 32}px;font-weight:800;color:var(--lm-card-acc)">${esc(d.callout.label)}</div><div class="ar-foot" style="margin-top:4px;color:var(--ink)">${esc(d.callout.note)}</div></div>` : ''}
    ${d.stamp ? `<div class="ar-stamp" id="ar-stamp" style="position:absolute;right:${P ? 40 : 80}px;top:${P ? 70 : 90}px;padding:10px 24px;border:5px solid var(--pos);border-radius:14px;color:var(--pos);font-size:${P ? 36 : 44}px;font-weight:900;letter-spacing:.08em;transform:rotate(-8deg) scale(.4);opacity:0">${esc(d.stamp)}</div>` : ''}
  </div>`;
  let js = headerJS(0.1) + landIn('#ar-doc', 0.2, { dur: 0.7, y: 40, scale: 0.96 });
  js += lines.map((t, i) => landIn(`#ar-l${i}`, 0.5 + i * 0.22, { dur: 0.4, y: 12 }) + (hl.has(i) ? `tl.to('#ar-h${i}',{scaleX:1,duration:.5,ease:'power2.out'},${(0.75 + i * 0.22).toFixed(2)});` : '')).join('');
  if (box >= 0) js += `tl.fromTo('#ar-l${box}',{outlineColor:'transparent'},{outlineColor:'var(--neg)',duration:.4},1.6);`;
  if (d.callout) js += popIn('#ar-co', 1.9, { from: 0.7 });
  if (d.stamp) js += `tl.to('#ar-stamp',{opacity:1,scale:1,duration:.4,ease:'back.out(2.5)'},2.5);`;
  return wrap(ctx, L, inner, css, js, o.duration || 7);
}
