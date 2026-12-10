// 条形图家族：竖柱 / 横条；simple / ranked / stacked / grouped / diverging / track / 100
// data: { title, kicker?, unit?, footnote?, series?: ['A','B'], items: [{ label, value, display?, values?: [..], note? }] }
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, num, fmt } from './_layout.mjs';

const RAMP = ['var(--accent-2)', 'var(--accent)', 'var(--lm-t3)', 'var(--pos)', 'var(--warn)'];

export function build(ctx, o) {
  const L = layout(ctx, o);
  const d = o.data || {};
  const items = (Array.isArray(d.items) && d.items.length ? d.items : [{ label: '甲', value: 42 }, { label: '乙', value: 31 }, { label: '丙', value: 18 }]).slice(0, 12);
  const mode = o.mode || 'simple';
  const orient = o.orientation || (['ranked', 'track', '100'].includes(mode) ? 'h' : 'v');
  const n = items.length, P = L.P;
  const { w: W, h: H } = L.box;
  const series = d.series || (mode === 'stacked' || mode === 'grouped' ? ['本期', '上期'] : []);
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 150 : 160) : 0;
  const footH = d.footnote ? 50 : 0;
  const cw = W, ch = H - headH - footH;
  const hi = o.highlight ?? (mode === 'ranked' ? 0 : -1);
  const values = o.values !== false;
  const panel = o.style !== 'bare';
  const vals = items.map(it => num(it.value ?? (it.values ? it.values.reduce((a, b) => a + num(b), 0) : 0)));
  const partMax = Math.max(...items.flatMap(it => Array.isArray(it.values) ? it.values.map(num) : [0]), 0);
  const maxV = mode === 'grouped' ? Math.max(partMax, 1) : Math.max(...vals, 1), minV = Math.min(...vals, 0);
  const colors = (d.colors && d.colors.length) ? d.colors : RAMP;
  let body = '', css = baseCSS(o), js = headerJS(0.1);

  if (mode === 'track' || mode === '100') {
    // 横向轨道：每行一条轨道按占比填满
    const rows = items.slice(0, mode === '100' ? 6 : 6);
    const rh = Math.min(P ? 110 : 120, ch / rows.length - 16);
    body = `${head}<div id="ar-chart" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px;display:flex;flex-direction:column;justify-content:center;gap:${P ? 14 : 18}px">` +
      rows.map((it, i) => {
        const pct = Math.max(2, Math.min(100, num(it.value)));
        const parts = (mode === '100' && Array.isArray(it.values)) ? it.values : [pct];
        const total = parts.reduce((a, b) => a + num(b), 0) || 100;
        let acc = 0;
        const segs = parts.map((p, k) => { const left = acc / total * 100; acc += num(p); return `<i class="ar-seg" id="ar-seg-${i}-${k}" style="position:absolute;left:${left}%;top:0;bottom:0;width:${num(p) / total * 100}%;background:${colors[k % colors.length]};transform-origin:0 50%;transform:scaleX(0);border-radius:${k === 0 ? '999px 0 0 999px' : (k === parts.length - 1 ? '0 999px 999px 0' : '0')}"></i>`; }).join('');
        return `<div class="ar-row" id="ar-row-${i}" style="opacity:0;display:grid;grid-template-columns:${P ? 200 : 300}px 1fr ${values ? (P ? 130 : 170) : 0}px;align-items:center;gap:${P ? 14 : 22}px">
          <div style="font-size:${P ? 30 : 34}px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(it.label)}</div>
          <div class="ar-track" style="position:relative;height:${rh * 0.55}px;border-radius:999px;background:var(--lm-soft);overflow:hidden">${segs}</div>
          ${values ? `<div class="ar-num" style="font-size:${P ? 34 : 40}px;color:${i === hi ? 'var(--lm-card-acc)' : 'var(--ink)'};text-align:right"><span id="ar-v-${i}">0</span>${esc(d.unit || '%')}</div>` : ''}</div>`;
      }).join('') + `</div>`;
    css += `.ar-track{box-shadow:inset 0 0 0 1px var(--lm-line)}`;
    js += rows.map((it, i) => `tl.fromTo('#ar-row-${i}',{opacity:0,x:${P ? 0 : -30}},{opacity:1,x:0,duration:.5,ease:'expo.out'},${(0.3 + i * 0.14).toFixed(2)});` +
      (Array.isArray(it.values) && mode === '100' ? it.values.map((p, k) => `tl.to('#ar-seg-${i}-${k}',{scaleX:1,duration:.7,ease:'expo.out'},${(0.45 + i * 0.14 + k * 0.08).toFixed(2)});`).join('') : `tl.to('#ar-seg-${i}-0',{scaleX:1,duration:.8,ease:'expo.out'},${(0.45 + i * 0.14).toFixed(2)});`) +
      (values ? countUp(`ar-v-${i}`, it.display ?? num(it.value), 0.5 + i * 0.14, { digits: o.digits || 0 }) : '')).join('\n');
  } else if (orient === 'h') {
    // 横条：ranked / simple / diverging
    const rh = Math.min(P ? 96 : 104, ch / n - 10);
    const labelW = P ? 190 : 280, valW = values ? (P ? 150 : 190) : 0;
    const diverging = mode === 'diverging';
    body = `${head}<div id="ar-chart" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px;display:flex;flex-direction:column;justify-content:center;gap:${P ? 10 : 14}px">` +
      items.map((it, i) => {
        const v = vals[i];
        const pct = diverging ? Math.abs(v) / Math.max(Math.abs(maxV), Math.abs(minV), 1) * 50 : v / maxV * 100;
        const neg = diverging && v < 0;
        const bw = Math.max(1.5, pct);
        const isHi = i === hi;
        return `<div class="ar-row" id="ar-row-${i}" style="opacity:0;display:grid;grid-template-columns:${labelW}px 1fr ${valW}px;align-items:center;gap:${P ? 14 : 20}px">
          <div style="font-size:${P ? 28 : 32}px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${mode === 'ranked' ? `<span class="ar-num" style="color:var(--muted);margin-right:12px">${String(i + 1).padStart(2, '0')}</span>` : ''}${esc(it.label)}</div>
          <div style="position:relative;height:${rh}px;${diverging ? `background:linear-gradient(90deg,transparent calc(50% - 1px),var(--rule) calc(50% - 1px),var(--rule) calc(50% + 1px),transparent calc(50% + 1px))` : ''}">
            <i id="ar-bar-${i}" style="position:absolute;top:50%;height:${Math.round(rh * 0.62)}px;margin-top:${-Math.round(rh * 0.31)}px;${diverging ? (neg ? `right:50%;transform-origin:100% 50%;` : `left:50%;transform-origin:0 50%;`) : 'left:0;transform-origin:0 50%;'}width:${bw}%;background:${isHi ? 'var(--accent)' : (diverging ? (neg ? 'var(--neg)' : 'var(--pos)') : (o.mono ? 'var(--ink)' : 'var(--accent-2)'))};border-radius:${diverging ? (neg ? '999px 0 0 999px' : '0 999px 999px 0') : (mode === 'ranked' ? '0 999px 999px 0' : '999px')};transform:scaleX(0)"></i>
            ${mode === 'ranked' && i === hi ? `<i id="ar-glow-${i}" style="position:absolute;left:0;top:50%;height:${Math.round(rh * 0.62)}px;margin-top:${-Math.round(rh * 0.31)}px;width:${bw}%;box-shadow:0 0 0 3px var(--accent);border-radius:999px;opacity:0"></i>` : ''}
          </div>
          ${values ? `<div class="ar-num" style="font-size:${P ? 32 : 38}px;color:${isHi ? 'var(--lm-card-acc)' : 'var(--ink)'};text-align:right"><span id="ar-v-${i}">0</span>${esc(d.unit || '')}</div>` : ''}</div>`;
      }).join('') + `</div>`;
    css += '';
    js += items.map((it, i) => `tl.fromTo('#ar-row-${i}',{opacity:0,x:${P ? 0 : -28}},{opacity:1,x:0,duration:.5,ease:'expo.out'},${(0.3 + i * 0.13).toFixed(2)});tl.to('#ar-bar-${i}',{scaleX:1,duration:.9,ease:'expo.out'},${(0.42 + i * 0.13).toFixed(2)});` +
      (values ? countUp(`ar-v-${i}`, it.display ?? vals[i], 0.5 + i * 0.13, { digits: o.digits || 0 }) : '') + (i === hi && mode === 'ranked' ? `tl.to('#ar-glow-${i}',{opacity:1,duration:.4},${(0.42 + i * 0.13 + 0.9).toFixed(2)});` : '')).join('\n');
  } else {
    // 竖柱：simple / stacked / grouped
    const gap = P ? 18 : 28, colW = (W - gap * (n - 1)) / n;
    const baseY = ch - (P ? 70 : 80);   // 留类目标签
    const hasGroups = mode === 'grouped' || mode === 'stacked';
    const groups = mode === 'grouped' ? 2 : 1;
    const colorOf = (k) => colors[k % colors.length];
    body = `${head}<div id="ar-chart" style="position:absolute;left:0;top:${headH}px;width:${W}px;height:${ch}px">
      <div style="position:absolute;left:0;right:0;top:${baseY}px;height:2px;background:var(--rule)"></div>` +
      items.map((it, i) => {
        const x = i * (colW + gap);
        const parts = hasGroups && Array.isArray(it.values) ? it.values : [vals[i]];
        const total = parts.reduce((a, b) => a + num(b), 0);
        let bars = '';
        if (mode === 'stacked') {
          let acc = 0;
          bars = parts.map((p, k) => { const h = num(p) / maxV * baseY * 0.9; const y = baseY - (acc + num(p)) / maxV * baseY * 0.9; acc += num(p); return `<i class="ar-bar" id="ar-bar-${i}-${k}" style="position:absolute;left:${colW * 0.18}px;width:${colW * 0.64}px;top:${y}px;height:${h}px;background:${colorOf(k)};border-radius:${k === parts.length - 1 ? '14px 14px 0 0' : '0'};transform-origin:50% 100%;transform:scaleY(0)"></i>`; }).join('');
        } else if (mode === 'grouped') {
          const gw = colW * 0.64 / parts.length;
          bars = parts.map((p, k) => { const h = num(p) / maxV * baseY * 0.9; return `<i class="ar-bar" id="ar-bar-${i}-${k}" style="position:absolute;left:${colW * 0.18 + k * gw}px;width:${gw - 6}px;top:${baseY - h}px;height:${h}px;background:${colorOf(k)};border-radius:12px 12px 0 0;transform-origin:50% 100%;transform:scaleY(0)"></i>`; }).join('');
        } else {
          const h = vals[i] / maxV * baseY * 0.9;
          bars = `<i class="ar-bar" id="ar-bar-${i}-0" style="position:absolute;left:${colW * 0.22}px;width:${colW * 0.56}px;top:${baseY - h}px;height:${h}px;background:${i === hi ? 'var(--accent)' : (o.mono ? 'var(--ink)' : 'var(--accent-2)')};border-radius:${o.sharp ? '4px' : '14px 14px 0 0'};transform-origin:50% 100%;transform:scaleY(0);${o.glow && i === hi ? 'box-shadow:0 0 40px color-mix(in srgb,var(--accent) 45%,transparent)' : ''}"></i>`;
        }
        const valEl = values ? (mode === 'grouped' ? `<div style="display:flex;gap:14px;justify-content:center">` + parts.map((p, k) => `<div class="ar-num" style="font-size:${P ? 26 : 32}px;color:${colorOf(k)}"><span id="ar-v-${i}-${k}">0</span>${esc(d.unit || '')}</div>`).join('') + `</div>` : `<div class="ar-num" style="font-size:${P ? 34 : 44}px;color:${i === hi ? 'var(--lm-card-acc)' : 'var(--ink)'}"><span id="ar-v-${i}-0">0</span>${esc(d.unit || '')}</div>`) : '';
        return `<div class="ar-col" id="ar-col-${i}" style="position:absolute;left:${x}px;top:0;width:${colW}px;height:${baseY}px;opacity:0">${bars}
          <div style="position:absolute;left:0;right:0;bottom:${baseY * 0.9 * Math.min(1, (mode === 'grouped' ? Math.max(...parts) : vals[i]) / maxV) + (mode === 'grouped' ? 30 : 10)}px;text-align:center">${valEl}</div></div>
          <div id="ar-lab-${i}" style="position:absolute;left:${x}px;top:${baseY + 16}px;width:${colW}px;text-align:center;font-size:${P ? 26 : 30}px;font-weight:700;color:${i === hi ? 'var(--lm-card-acc)' : 'var(--muted)'};opacity:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(it.label)}</div>`;
      }).join('') +
      (series.length && hasGroups ? `<div id="ar-legend" style="position:absolute;right:0;top:0;display:flex;gap:22px;opacity:0">${series.map((s, k) => `<span style="display:inline-flex;align-items:center;gap:8px;font-size:${P ? 24 : 26}px;color:var(--muted)"><i style="width:14px;height:14px;border-radius:4px;background:${colorOf(k)};display:inline-block"></i>${esc(s)}</span>`).join('')}</div>` : '') +
      (o.target ? `<div id="ar-target" style="position:absolute;left:0;right:0;top:${baseY - num(o.target.value) / maxV * baseY * 0.9}px;border-top:2px dashed var(--muted);opacity:0"></div><div id="ar-target-l" style="position:absolute;right:0;top:${baseY - num(o.target.value) / maxV * baseY * 0.9 - 34}px;font-size:${P ? 20 : 22}px;color:var(--muted);opacity:0">${esc(o.target.label || '目标')}</div>` : '') +
      `</div>${d.footnote ? `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>` : ''}`;
    js += items.map((it, i) => {
      const parts = hasGroups && Array.isArray(it.values) ? it.values : [vals[i]];
      return `tl.fromTo('#ar-col-${i}',{opacity:0},{opacity:1,duration:.3},${(0.3 + i * 0.12).toFixed(2)});` + parts.map((p, k) => `tl.to('#ar-bar-${i}-${k}',{scaleY:1,duration:.9,ease:'expo.out'},${(0.35 + i * 0.12 + k * 0.08).toFixed(2)});`).join('') +
        (values ? parts.map((p, k) => countUp(`ar-v-${i}-${k}`, (mode === 'grouped' ? p : (it.display ?? vals[i])), 0.45 + i * 0.12 + k * 0.08, { digits: o.digits || 0 })).join('') : '') +
        `tl.fromTo('#ar-lab-${i}',{opacity:0,y:8},{opacity:1,y:0,duration:.4},${(0.4 + i * 0.12).toFixed(2)});`;
    }).join('\n') + (series.length && hasGroups ? `tl.fromTo('#ar-legend',{opacity:0},{opacity:1,duration:.5},0.6);` : '') + (o.target ? `tl.fromTo('#ar-target,#ar-target-l',{opacity:0},{opacity:1,duration:.5},1.2);` : '') + (d.footnote ? `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},1.6);` : '');
  }
  if (panel && mode !== 'track' && mode !== '100') css += `.ar-root #ar-content>div{}`;
  return wrap(ctx, L, body, css, js, o.duration || 6.8);
}
