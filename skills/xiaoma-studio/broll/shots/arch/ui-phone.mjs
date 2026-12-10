// 手机特写：app | lock | wallet；圆环进度、清单、聊天、通知堆叠、余额、批准按钮、标注
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, icon, popIn, landIn, phoneMockup, lmCursor } from './_layout.mjs';

const DEF = { app: '清单', screen: { ring: { value: 72, label: '今日目标' }, list: ['晨跑 5 公里', '读书 30 分钟', '写 500 字'], chat: [], notifications: [{ title: '订单已发货', note: '刚刚' }, { title: '有人评论了你', note: '2 分钟前' }, { title: '今日提醒：复盘', note: '10 分钟前' }], balance: { value: '12,480', unit: '元' } }, callouts: [{ label: '每日目标' }, { label: '清单打勾' }] };

export function build(ctx, o) {
  const L = layout(ctx, o), d = { ...DEF, ...(o.data || {}) }, P = L.P, s = d.screen || {};
  const style = o.style || 'app';
  const { w: W, h: H } = L.box;
  const head = (d.title || d.kicker) ? header({ ...o, data: d, P }) : '';
  const headH = (d.title || d.kicker) ? (P ? 140 : 150) : 0, ch = H - headH;
  const ph = Math.min(ch, P ? 1100 : 760), pw = ph * 0.52;
  const px = P ? (W - pw) / 2 : (o.presenter && o.presenter !== 'none' ? W - pw - 20 : (W - pw) / 2 - (o.calloutSide === false ? 0 : 160)), py = headH + (ch - ph) / 2;
  const notifs = (s.notifications || []).slice(0, 4), list = (s.list || []).slice(0, 4), chat = (s.chat || []).slice(0, 3);
  const screenW = pw - 28, screenH = ph - 28;
  const callouts = (d.callouts || []).slice(0, 2).map((c, k) => { const y = py + ph * (0.22 + k * 0.4); const left = P ? false : (o.calloutSide === false ? false : true); return `<div id="ar-co${k}" style="position:absolute;opacity:0;z-index:6;left:${left ? Math.max(0, px - 360) : Math.min(W - 300, px + pw + 40)}px;top:${y - 26}px;width:320px"><div class="ar-tag" style="height:${P ? 56 : 60}px;font-size:${P ? 26 : 28}px;border-radius:16px">${esc(c.label)}</div>${left ? '' : ''}<svg style="position:absolute;left:${left ? 320 : -40}px;top:22px;width:40px;height:20px;overflow:visible" viewBox="0 0 40 20"><path id="ar-col${k}" d="M${left ? 0 : 40} 10 H${left ? 40 : 0}" stroke="var(--accent)" stroke-width="3" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg></div>`; }).join('');
  let screen = '';
  if (style === 'lock') {
    screen = `<div style="position:absolute;inset:0;padding:${P ? 60 : 50}px ${P ? 28 : 24}px;display:flex;flex-direction:column;align-items:center;gap:14px;background:linear-gradient(160deg,var(--surface),var(--surface-2))">
      <div class="ar-num" id="ar-clock" style="font-size:${P ? 110 : 86}px;color:var(--ink);margin-top:${P ? 40 : 20}px;opacity:0">9:41</div><div class="ar-foot">10 月 12 日 · 周六</div>
      <div style="flex:1;display:flex;flex-direction:column;justify-content:flex-start;gap:12px;width:100%;margin-top:24px">${notifs.map((n, i) => `<div class="ar-card" id="ar-n${i}" style="opacity:0;padding:${P ? 16 : 14}px ${P ? 20 : 18}px"><div style="font-size:${P ? 26 : 24}px;font-weight:800;color:var(--ink)">${esc(n.title)}</div><div class="ar-foot">${esc(n.note)}</div></div>`).join('')}</div></div>`;
  } else if (s.balance) {
    screen = `<div style="position:absolute;inset:0;padding:${P ? 44 : 36}px ${P ? 26 : 22}px;display:flex;flex-direction:column;gap:18px;background:var(--surface)">
      <div class="ar-foot">余额</div><div class="ar-num" style="font-size:${P ? 96 : 76}px;color:var(--ink)"><span id="ar-bal">0</span><span style="font-size:${P ? 40 : 32}px;color:var(--muted)">${esc(s.balance.unit)}</span></div>
      <div class="ar-card" style="padding:${P ? 18 : 16}px;display:flex;gap:12px;align-items:center">${icon('trendingUp', P ? 36 : 30, 2.2)}<div><div class="ar-foot">本月收益</div><div style="font-size:${P ? 34 : 28}px;font-weight:800;color:var(--pos)">+8.2%</div></div></div>
      ${list.map((t, i) => `<div id="ar-li${i}" style="opacity:0;display:flex;align-items:center;gap:12px;padding:${P ? 14 : 12}px 0;border-bottom:1px solid var(--rule)"><span style="width:${P ? 36 : 32}px;height:${P ? 36 : 32}px;border-radius:10px;background:var(--lm-soft);display:grid;place-items:center;color:var(--lm-soft-ink)">${icon(['download', 'upload', 'share', 'heart'][i % 4], P ? 20 : 18, 2)}</span><span style="font-size:${P ? 26 : 22}px;font-weight:700;color:var(--ink)">${esc(t)}</span></div>`).join('')}</div>`;
  } else {
    const ring = s.ring ? `<div style="position:relative;width:${P ? 300 : 220}px;height:${P ? 300 : 220}px;margin:${P ? 10 : 4}px auto"><svg viewBox="0 0 100 100" style="width:100%;height:100%;transform:rotate(-90deg)"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--lm-soft)" stroke-width="10"/><circle id="ar-ring" cx="50" cy="50" r="42" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg><div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><div class="ar-num" style="font-size:${P ? 64 : 48}px;color:var(--ink)"><span id="ar-rv">0</span>%</div><div class="ar-foot">${esc(s.ring.label)}</div></div></div></div>` : '';
    screen = `<div style="position:absolute;inset:0;padding:${P ? 36 : 28}px ${P ? 24 : 20}px;display:flex;flex-direction:column;gap:${P ? 16 : 12}px;background:var(--surface)">
      <div style="display:flex;align-items:center;justify-content:space-between"><div style="font-size:${P ? 34 : 28}px;font-weight:800;color:var(--ink)">${esc(d.app)}</div>${icon('bell', P ? 30 : 24, 2)}</div>
      ${ring}
      ${list.map((t, i) => `<div id="ar-li${i}" style="opacity:0;display:flex;align-items:center;gap:12px;padding:${P ? 14 : 12}px;border-radius:14px;background:var(--surface-2)"><span class="ar-chk" id="ar-lc${i}" style="width:${P ? 34 : 30}px;height:${P ? 34 : 30}px;border-radius:50%;border:2.5px solid var(--lm-card-acc);display:grid;place-items:center;color:var(--accent-ink);flex:none;opacity:0;transform:scale(.4)">${icon('check', P ? 18 : 16, 3)}</span><span style="font-size:${P ? 26 : 22}px;font-weight:700;color:var(--ink)">${esc(t)}</span></div>`).join('')}
      ${chat.map((m, i) => `<div id="ar-m${i}" style="opacity:0;align-self:${m.from === '我' ? 'flex-end' : 'flex-start'};max-width:85%;padding:10px 16px;border-radius:16px;background:${m.from === '我' ? 'var(--accent)' : 'var(--surface-2)'};color:${m.from === '我' ? 'var(--accent-ink)' : 'var(--ink)'};font-size:${P ? 24 : 20}px">${esc(m.text)}</div>`).join('')}
      ${notifs.length && style === 'app' ? `<div style="position:absolute;left:${P ? 14 : 12}px;right:${P ? 14 : 12}px;top:${P ? 90 : 70}px;display:flex;flex-direction:column;gap:8px;z-index:4">${notifs.map((n, i) => `<div class="ar-card" id="ar-n${i}" style="opacity:0;padding:${P ? 14 : 12}px ${P ? 18 : 16}px;display:flex;gap:12px;align-items:center">${icon('bell', P ? 26 : 22, 2)}<div><div style="font-size:${P ? 24 : 20}px;font-weight:800;color:var(--ink)">${esc(n.title)}</div><div class="ar-foot">${esc(n.note)}</div></div></div>`).join('')}</div>` : ''}
      ${o.approve ? `<div id="ar-btn" style="opacity:0;margin-top:auto;height:${P ? 84 : 68}px;border-radius:999px;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-size:${P ? 30 : 26}px;font-weight:800">批准并继续</div>` : ''}
    </div>`;
  }
  const phone = phoneMockup({ id: 'ar-phone', body: screen, width: '100%', height: '100%' });
  const cursor = (o.approve || o.cursor) ? `<div id="ar-cur" style="position:absolute;left:${px + pw / 2 - 30}px;top:${py + ph - 120}px;z-index:7;opacity:0">${lmCursor('ar-cursor')}</div>` : '';
  let inner = `${head}<div id="ar-ph" style="position:absolute;left:${px}px;top:${py}px;width:${pw}px;height:${ph}px;opacity:0">${phone}${cursor}</div>${callouts}`;
  if (d.footnote) inner += `<div class="ar-foot" id="ar-foot" style="position:absolute;left:0;bottom:0;opacity:0">${esc(d.footnote)}</div>`;
  let css = baseCSS(o), js = headerJS(0.1) + landIn('#ar-ph', 0.2, { dur: 0.7, y: 40 });
  if (s.ring) js += `tl.fromTo('#ar-ring',{strokeDashoffset:1},{strokeDashoffset:${1 - Math.max(0, Math.min(100, s.ring.value)) / 100},duration:1.4,ease:'power3.out'},0.7);` + countUp('ar-rv', s.ring.value, 0.7, { dur: 1.4 });
  if (s.balance) js += countUp('ar-bal', String(s.balance.value).replace(/,/g, ''), 0.7, { dur: 1.4 });
  if (style === 'lock') js += `tl.fromTo('#ar-clock',{opacity:0,y:20},{opacity:1,y:0,duration:.5},0.6);` + notifs.map((_, i) => landIn(`#ar-n${i}`, 1.0 + i * 0.5, { dur: 0.4, y: -30 })).join('');
  else { js += list.map((_, i) => landIn(`#ar-li${i}`, 0.8 + i * 0.3, { dur: 0.4, y: 14 }) + (s.ring || list.length ? `tl.to('#ar-lc${i}',{opacity:1,scale:1,duration:.35,ease:'back.out(2.2)'},${(1.05 + i * 0.3).toFixed(2)});tl.to('#ar-lc${i}',{backgroundColor:'var(--accent)',duration:.25},${(1.05 + i * 0.3).toFixed(2)});` : '')).join('') + chat.map((_, i) => landIn(`#ar-m${i}`, 1.0 + i * 0.5, { dur: 0.4, y: 14 })).join('') + notifs.map((_, i) => landIn(`#ar-n${i}`, 1.6 + i * 0.5, { dur: 0.4, y: -30 })).join(''); }
  if (o.approve) js += `tl.fromTo('#ar-btn',{opacity:0,y:20},{opacity:1,y:0,duration:.4},1.4);tl.fromTo('#ar-cur',{opacity:0,y:60},{opacity:1,y:0,duration:.5},1.8);tl.to('#ar-cur',{y:36,scale:.9,duration:.15,yoyo:true,repeat:1},2.4);tl.to('#ar-btn',{backgroundColor:'var(--pos)',duration:.3},2.55);tl.set('#ar-btn',{textContent:'已批准 ✓'},2.55);`;
  (d.callouts || []).slice(0, 2).forEach((c, k) => { js += `tl.fromTo('#ar-co${k}',{opacity:0,x:${P ? 0 : (o.calloutSide === false ? 20 : -20)}},{opacity:1,x:0,duration:.4},${(1.8 + k * 0.3).toFixed(2)});tl.fromTo('#ar-col${k}',{strokeDashoffset:1},{strokeDashoffset:0,duration:.3},${(1.8 + k * 0.3).toFixed(2)});`; });
  if (d.footnote) js += `tl.fromTo('#ar-foot',{opacity:0},{opacity:1,duration:.5},2.2);`;
  return wrap(ctx, L, inner, css, js, o.duration || 7);
}
