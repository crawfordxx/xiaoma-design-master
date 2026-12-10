#!/usr/bin/env node
// 生成 showcase/xiaoma-studio/broll/index.html（镜头全集页）。用法：node showcase/xiaoma-studio/broll/build-page.mjs
import fss from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const SHOTS = path.join(REPO, 'skills/xiaoma-studio/broll/shots');
const CATS = ['口播叠加', '图表数据', '动态文字', '转场章节', '产品UI', '图解步骤证据'];
const BZH = { presenter: '介绍人', list: '列举', contrast: '对比', number: '数字', chart: '图表', ranking: '排名', steps: '步骤', concept: '概念', process: '流程', timeline: '时间线', takeaway: '结论', quote: '引语', chapter: '章节', 'product-ui': '产品界面', evidence: '证据', transition: '转场' };
const STYLES = [['black-grid-white', '黑底白格'], ['pure-bw', '黑白描边'], ['dark-yellow-grid', '暗底黄格'], ['frosted-white', '磨砂白'], ['craft-green-mat', '绿切割垫'], ['ice-blue-lab', '冰蓝实验室'], ['wallstreet-crimson-gold', '绯红鎏金'], ['sandbox-mint-stack', '炭灰薄荷'], ['pitch-neon-lime', '霓虹青柠'], ['walnut-studio-cyan', '胡桃青绿'], ['noir-crimson-spec', '黑底赤红'], ['paper-ink-orange', '暖纸墨橙'], ['grunge-vintage-sand', '做旧羊皮纸'], ['studio-silver-noir', '钛银'], ['cobalt-course', '钴蓝'], ['terracotta-desk-grid', '陶土桌面']];
const CLIPS = [['chapter-label-stack', '章节卡 · 暗底黄格'], ['kpi-quad-strip', '四格 KPI 条 · 黑底白格'], ['ranking-top-five', '五强榜单卡 · 磨砂白'], ['diagram-funnel-absorption', '漏斗吸收图 · 钴蓝'], ['steps-numbered-pill', '编号步骤条 · 黑白描边'], ['chart-stacked-share-shift', '堆叠份额变化柱 · 磨砂白'], ['compare-feature-matrix', '功能对比矩阵 · 炭灰薄荷'], ['diagram-sequence-lanes', '泳道时序图 · 冰蓝实验室'], ['type-copy-correction', '文案改写卡 · 霓虹青柠'], ['ui-phone-coverflow-fan', '五机扇形展开 · 黑底白格'],
  ['clip2-top-highlighted-bar-leaderboard', '高亮榜首条形榜 · 黑底白格'], ['clip2-dual-curve-correlation-notes', '双线相关性 · 磨砂白'], ['clip2-waffle-grid-cost-breakdown', '华夫格占比填充 · 钴蓝'], ['clip2-roman-chapter-progressive-lit', '罗马数字章节点亮 · 暗底黄格'], ['clip2-marquee-question-chapter-card', '灯牌悬念提问 · 霓虹青柠'], ['clip2-stakeholder-chat-bubble-thread', '来信消息串 · 炭灰薄荷'], ['clip2-doc-timestamp-lower-third', '纪实日期字幕条 · 冰蓝实验室'], ['clip2-ui-phone-notification-approves', '手机一键批准 · 胡桃青绿'], ['clip2-polkadot-concept-title-card', '波点术语卡 · 黑底赤红']];
const PORTRAITS = [['ranking-top-five', '五强榜单卡'], ['kpi-quad-strip', '四格 KPI 条'], ['steps-numbered-pill', '编号步骤条'], ['diagram-funnel-absorption', '漏斗吸收图'], ['lower-third-nameplate', '斜切名牌条'], ['compare-feature-matrix', '功能对比矩阵']];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shots = [];
for (const f of fss.readdirSync(SHOTS).filter(f => !f.startsWith('_') && f.endsWith('.mjs')).sort()) {
  const id = f.replace(/\.mjs$/, '');
  const mod = await import(pathToFileURL(path.join(SHOTS, f)).href);
  const m = mod.meta || {};
  const zh = m.zh || m.nameEn || id;
  shots.push({ id, zh, cat: m.category || '其他', beats: (m.beats || []).map(b => BZH[b] || b), desc: m.description || '', dur: m.duration, presenter: !!m.needsPresenter, poster: fss.existsSync(path.join(HERE, 'posters', id + '.jpg')) });
}
const planMd = (() => { try { return fss.readFileSync(path.join(HERE, 'plan.md'), 'utf8'); } catch { return ''; } })();
const planTable = planMd.slice(planMd.indexOf('| # |'));

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>口播 B-roll 镜头库 · xiaoma-studio</title>
<style>
:root{--bg:#08090c;--panel:#12161c;--line:rgba(255,255,255,.12);--ink:#f5f7fa;--muted:#9ca3af;--acc:#38bdf8;--mono:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.6 -apple-system,"PingFang SC","Noto Sans SC","Helvetica Neue",Arial,sans-serif}
a{color:var(--acc);text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:1240px;margin:0 auto;padding:0 24px}
header{padding:72px 0 28px;border-bottom:1px solid var(--line)}
.eyebrow{font:700 12px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
h1{font-size:44px;line-height:1.1;margin:18px 0 14px;letter-spacing:-.02em}h1 em{font-style:normal;color:var(--acc)}
.lead{font-size:18px;color:var(--muted);max-width:820px}
h2{font-size:26px;margin:64px 0 8px;letter-spacing:-.01em}h2 small{font:500 14px var(--mono);color:var(--muted);margin-left:12px}
.note{color:var(--muted);margin:0 0 22px}
pre{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:16px 18px;overflow:auto;font:13px/1.6 var(--mono);color:#dbeafe}
table{border-collapse:collapse;width:100%;font-size:13.5px}th,td{border-bottom:1px solid var(--line);padding:9px 10px;text-align:left;vertical-align:top}th{color:var(--muted);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.card img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}
.card .b{padding:12px 14px 14px}.card .t{font-weight:700;font-size:15px}.card .t span{font:500 11px var(--mono);color:var(--muted);margin-left:8px}
.card .d{color:var(--muted);font-size:13px;margin-top:4px}.card .k{margin-top:8px;display:flex;gap:6px;flex-wrap:wrap}
.k i{font:500 11px/1 var(--mono);font-style:normal;padding:5px 8px;border-radius:999px;border:1px solid var(--line);color:#cbd5e1}.k i.p{border-color:rgba(56,189,248,.5);color:var(--acc)}
.styles{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}.styles figure{margin:0}.styles img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;border:1px solid var(--line)}
.styles figcaption{font:500 12px var(--mono);color:var(--muted);margin-top:6px}
.portrait{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px}.portrait img{display:block;width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:12px;border:1px solid var(--line)}
.videos{display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:18px}.videos video{display:block;width:100%;aspect-ratio:16/9;background:#000;border-radius:12px;border:1px solid var(--line)}
.videos figcaption{font:500 12px var(--mono);color:var(--muted);margin-top:6px}
footer{margin:80px 0 40px;padding-top:20px;border-top:1px solid var(--line);color:var(--muted);font-size:13px}
.reveal{opacity:0;transform:translateY(14px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}.reveal.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}}
</style></head><body><div class="wrap">
<header class="reveal">
  <div class="eyebrow">xiaoma-studio · B-roll 镜头库</div>
  <h1>每一句台词，配一个让观众<em>看见</em>它的镜头</h1>
  <p class="lead">${shots.length} 个参数化镜头模板（20 个 archetype × 选项 × 示例数据），按句型选（介绍人 / 列举 / 对比 / 数字 / 图表 / 排名 / 步骤 / 概念 / 流程 / 时间线 / 结论 / 章节 / 产品界面 / 证据），内容用 JSON 填，时长跟台词走；16 套视觉风格一条视频只用一套；4 种画幅底部字幕带永远留空。另附 505 种镜头词典（<a href="../../../skills/xiaoma-studio/references/broll-shots.md">broll-shots.md</a>）给没有现成模板的句子指方向。</p>
<pre>node &lt;skill&gt;/broll/scripts/create.mjs --plan script.srt --out plan.json        # 逐句配镜头
node &lt;skill&gt;/broll/scripts/create.mjs --shot kpi-quad-strip --out 01 --data 01.json --duration 6.3 --media presenter.mp4 --render --lint</pre>
</header>

<h2 class="reveal">成片 <small>无声 30 fps · 1080p · 每条 = 一句台词的时长</small></h2>
<p class="note">每条片段在页面里循环播放（静音）。前 10 条是镜头库的首批模板，后 9 条来自 507 个镜头里的其他 archetype；按序拼成 <a href="../docs/broll-reel.mp4">broll-reel.mp4</a> 和 <a href="../docs/broll-reel-2.mp4">broll-reel-2.mp4</a>。</p>
<div class="videos reveal">${CLIPS.filter(c => fss.existsSync(path.join(HERE, 'docs', c[0].startsWith('clip2-') ? `${c[0]}.mp4` : `clip-${c[0]}.mp4`))).map(c => `<figure><video src="docs/${c[0].startsWith('clip2-') ? c[0] : 'clip-' + c[0]}.mp4" autoplay muted loop playsinline controls></video><figcaption>${esc(c[1])} · ${c[0].replace(/^clip2-/, '')}</figcaption></figure>`).join('')}</div>

<h2 class="reveal">逐句配镜头 <small>script.txt / srt → plan.md</small></h2>
<p class="note">下面是对一段 10 句口播自动生成的计划（<a href="script.txt">script.txt</a> → <a href="plan.json">plan.json</a>）：每句判断句型，给出首选 + 备选镜头和可直接执行的命令。</p>
<div class="card reveal" style="padding:14px 16px;overflow:auto">${planTable || '<p class="note">plan.md 还没生成：bash showcase/xiaoma-studio/broll/build.sh</p>'}</div>

<h2 class="reveal">16 套视觉风格 <small>同一个镜头，换 --style</small></h2>
<p class="note">四格 KPI 条在 16 套风格下的结束帧。风格是一组 CSS 令牌（底色 / 表面 / 强调 / 圆角 / 阴影），组件按表面模式自动切换玻璃 / 描边 / 暗面。</p>
<div class="styles reveal">${STYLES.filter(s => fss.existsSync(path.join(HERE, 'styles', s[0] + '.jpg'))).map(s => `<figure><img src="styles/${s[0]}.jpg" alt="${esc(s[1])}" loading="lazy"><figcaption>${esc(s[1])} · ${s[0]}</figcaption></figure>`).join('')}</div>

<h2 class="reveal">竖屏 <small>9:16 · 内容在上、口播窗在字幕带上方</small></h2>
<div class="portrait reveal">${PORTRAITS.filter(p => fss.existsSync(path.join(HERE, 'portrait', p[0] + '.jpg'))).map(p => `<img src="portrait/${p[0]}.jpg" alt="${esc(p[1])}" loading="lazy">`).join('')}</div>

${CATS.map(cat => { const items = shots.filter(s => s.cat === cat); if (!items.length) return ''; return `<h2 class="reveal">${esc(cat)} <small>${items.length} 个</small></h2>
<div class="grid reveal">${items.map(s => `<article class="card">${s.poster ? `<img src="posters/${s.id}.jpg" alt="${esc(s.zh)}" loading="lazy">` : ''}<div class="b"><div class="t">${esc(s.zh)}<span>${s.id}</span></div><div class="d">${esc(s.desc)}</div><div class="k"><i>${s.dur}s</i>${s.beats.map(b => `<i>${esc(b)}</i>`).join('')}${s.presenter ? '<i class="p">口播窗</i>' : ''}</div></div></article>`).join('')}</div>`; }).join('')}

<footer class="reveal">由 xiaoma-studio 的 B-roll 镜头库生成（<a href="build.sh">build.sh</a> 出资产，<a href="build-page.mjs">build-page.mjs</a> 出本页）。口播素材位是示意图（<a href="presenter.svg">presenter.svg</a>）。规则见 <a href="../../../skills/xiaoma-studio/references/broll.md">broll.md</a> / <a href="../../../skills/xiaoma-studio/references/broll-rules.md">broll-rules.md</a>。</footer>
</div>
<script>
document.querySelectorAll('.reveal').forEach(el=>{if(!('IntersectionObserver'in window)){el.classList.add('in');return;}const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.06,rootMargin:'0px 0px -6% 0px'});io.observe(el);});
document.querySelectorAll('video').forEach(v=>{const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause();})},{threshold:.35});io.observe(v);});
</script></body></html>`;
fss.writeFileSync(path.join(HERE, 'index.html'), html);
console.log('index.html', html.length, 'shots', shots.length);
