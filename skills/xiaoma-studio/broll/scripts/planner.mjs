// 逐句配镜头：把口播脚本 / SRT 拆成句子，判断每句的"句型"（beats），再从镜头库里挑镜头。
//   node broll/scripts/create.mjs --plan script.txt --out plan.json
// 输出 plan.json（机器用）和 plan.md（人看），每句附带可直接执行的生成命令。
import fss from 'node:fs';
import path from 'node:path';
import { loadAllShots, ROOT } from './catalog.mjs';

const CATALOG_PATH = path.join(ROOT, '..', 'references', 'broll-shots.json');

// ---------- 句型规则 ----------
// 每条：正则 + 权重。中文和英文各写一套；一条句子可以命中多个句型，取分最高的 1–2 个。
const RULES = [
  ['chapter',    /(第[一二三四五六七八九十\d]+[章部分节幕]|^#+\s|chapter\s+\d|part\s+\d|section\s+\d)/i, 5],
  ['steps',      /(第一步|第二步|第三步|第四步|第[一二三四五六七八九十]步|步骤|流程是|首先|然后|接着|再然后|最后一步|step\s+\d|first,|second,|then\b|finally)/i, 3],
  ['ranking',    /(前[三五十八二十]([名个位家种]|\b)|top\s?\d|排名|榜首|第[一二三四五六七八九十]名|排第|倒数第|排行榜|榜单|ranked|leaderboard|#\d)/i, 4],
  ['timeline',   /((19|20)\d{2}\s*年|时间线|历程|早期|当年|后来|直到|至今|过去\d+年|近\d+年|timeline|decade|century|ago\b)/i, 3],
  ['contrast',   /(对比|相比|相对|比起|而不是|与之相比|之前.{0,8}(现在|如今)|过去.{0,8}(现在|如今)|区别|差异|不同点|优缺点|各有|却|但是|反而|\bvs\.?\b|\bversus\b|compared|difference|before\s+(and|vs)\s+after|\bbut\b|\bhowever\b|rather than)/i, 3],
  ['process',    /(流程|从.{1,12}(到|进|流入|走向).{1,12}(再到|然后|最后|变成|产出)|经过|进入|产出|转化为|变成|流向|汇总到|分发到|pipeline|workflow|turns? into|leads? to|flows? into|feeds? into)/i, 3],
  ['concept',    /(由.{1,8}组成|分为|分成|包括.{1,8}和|结构是|构成|本质|原理|逻辑是|什么是|指的是|意思是什么|怎么理解|consists of|is made of|components|how .{2,20} works|what is\b)/i, 3],
  ['evidence',   /(研究|论文|报告|数据来源|根据.{0,10}(报告|研究|调查|统计)|调查显示|实验|出处|引用|白皮书|期刊|学者|教授|study|research|paper|report|according to|survey|experiment)/i, 3],
  ['product-ui', /(打开|点击|进入.{0,6}(页面|界面|后台)|界面|仪表盘|后台|屏幕上|功能|按钮|设置里|菜单|产品里|应用里|App|小程序|插件|dashboard|interface|on screen|click|settings|panel|UI\b)/i, 3],
  ['chart',      /(趋势|增长|下降|上涨|下滑|占比|份额|分布|变化|走势|比例|结构比|曲线|柱状|逐年|逐月|季度|环比|同比|trend|share|growth|decline|distribution|chart|over time)/i, 3],
  ['quote',      /(“|”|"|说道|曾说|有句话|金句|原话|名言|引用了|说过|说过一句话|quote|said that)/i, 2],
  ['takeaway',   /(总结|一句话|所以|因此|这意味着|关键是|重点是|记住|结论|说白了|也就是说|换句话说|本质上|其实|takeaway|in short|bottom line|the point is|means that)/i, 3],
  ['presenter',  /^(大家好|嗨|哈喽|我是|我叫|欢迎|今天我们|这期|这期视频|hi\b|hello|welcome back|i'?m\b|my name is)/i, 3],
  ['number',     /(\d+(\.\d+)?\s*(%|％|倍|万|亿|千元|元|块|美元|美金|秒|分钟|小时|天|年|个月|个|人|条|次|家|种|x|×)|翻[一俩两三]番|翻倍|[一两二三四五六七八九十]+倍|一半|\\$\d|\d+(\.\d+)?[kmb]\b)/i, 2],
  ['list',       /(第一[，,、]|第二[，,、]|第三[，,、]|[一二三四五六七八九十]是：|以下|这几|这几个|几个|要点|清单|三种|四个|五大|两类|\d+\s*(个|种|类|点|件事)[^年月日]|、.*、|list\b)/i, 2],
];

export function classify(text) {
  const scores = {};
  for (const [beat, re, w] of RULES) if (re.test(text)) scores[beat] = (scores[beat] || 0) + w;
  // 数字型句子若同时有趋势词，chart 已经加分；纯数字强则 number
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const beats = sorted.slice(0, 2).filter(([, s]) => s >= 2).map(([b]) => b);
  return { beats: beats.length ? beats : ['takeaway'], scores };
}

// ---------- 读脚本 ----------
export function parseScript(raw, ext) {
  if (ext === '.srt' || /^\d+\s*\n\d{2}:\d{2}:\d{2}[,.]\d{3}\s*-->/.test(raw.trim())) return parseSrt(raw);
  const lines = raw.split(/\n+/).map(l => l.trim().replace(/^(\d{1,2}[.)]\s+|[-*•]\s+)/, '')).filter(Boolean);
  const segs = [];
  let t = 0;
  for (const l of lines) {
    const isHead = /^#+\s/.test(l);
    const text = l.replace(/^#+\s*/, '');
    const d = estimateDuration(text);
    segs.push({ text, start: t, end: t + d, heading: isHead });
    t += d + 0.2;
  }
  return segs;
}

function parseSrt(raw) {
  const blocks = raw.replace(/\r/g, '').split(/\n\n+/);
  const segs = [];
  for (const b of blocks) {
    const m = b.match(/(\d{2}):(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})[,.](\d{3})/);
    if (!m) continue;
    const s = (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) + (+m[4]) / 1000;
    const e = (+m[5]) * 3600 + (+m[6]) * 60 + (+m[7]) + (+m[8]) / 1000;
    const text = b.slice(b.indexOf(m[0]) + m[0].length).replace(/<[^>]+>/g, '').trim();
    if (text) segs.push({ text, start: s, end: e });
  }
  return segs;
}

// 中文约 4.2 字/秒，英文约 2.6 词/秒；一条镜头至少 3 秒、最多 12 秒
export function estimateDuration(text) {
  const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9']+/g) || []).length;
  const d = cjk / 4.2 + words / 2.6;
  return +Math.min(12, Math.max(3, d)).toFixed(2);
}

// ---------- 挑镜头 ----------
function loadCatalog() {
  try { return JSON.parse(fss.readFileSync(CATALOG_PATH, 'utf8')); } catch { return { shots: [] }; }
}

export function pickShots(beats, { implemented, catalog, hasMedia }) {
  const scored = [];
  for (const s of implemented) {
    const sb = s.meta.beats || [];
    const hit = beats.findIndex(b => sb.includes(b));
    if (hit < 0) continue;
    if (!hasMedia && s.meta.needsPresenter) continue;
    // 主句型命中优先；有口播素材时，带口播窗的叠加镜头优先（口播视频的主体是人）
    scored.push({ s, rank: hit * 10 + (hasMedia ? (s.meta.needsPresenter ? 0 : 1) : 0) });
  }
  scored.sort((a, b) => a.rank - b.rank);
  const out = scored.slice(0, 3).map(({ s }, i) => ({ id: s.id, zh: s.meta.zh, status: 'ready', duration: s.meta.duration, presenter: !!s.meta.needsPresenter, role: i === 0 ? 'primary' : 'alternate' }));
  // 没有现成实现时，从镜头词典里给 3 个可自建的方向
  if (!out.length) {
    const pool = catalog.filter(c => (c.beats || []).some(b => beats.includes(b)));
    for (const c of pool.slice(0, 3)) out.push({ id: c.id, zh: c.zh, status: 'catalog', note: c.note, presenter: c.presenter, role: 'primary' });
  }
  return out;
}

export async function planFile(file, outFile, { style, aspect, hasMedia = true } = {}) {
  const raw = fss.readFileSync(file, 'utf8');
  const segs = parseScript(raw, path.extname(file).slice(1));
  const implemented = await loadAllShots();
  const catalog = loadCatalog().shots || [];
  const plan = segs.map((seg, i) => {
    const { beats } = classify(seg.text);
    const shots = pickShots(beats, { implemented, catalog, hasMedia });
    const dur = +(seg.end - seg.start).toFixed(2);
    const first = shots[0];
    return {
      index: i + 1, start: +seg.start.toFixed(2), end: +seg.end.toFixed(2), duration: dur, text: seg.text, beats,
      shots,
      build: first && first.status === 'ready'
        ? `node broll/scripts/create.mjs --shot ${first.id} --out broll/${String(i + 1).padStart(2, '0')}-${first.id} --data broll/${String(i + 1).padStart(2, '0')}.json --duration ${dur}${style ? ` --style ${style}` : ''}${aspect ? ` --aspect ${aspect}` : ''}${hasMedia ? ' --media presenter.mp4' : ''}`
        : null,
    };
  });
  const summary = { lines: plan.length, totalSeconds: +(segs.reduce((a, s) => a + s.end - s.start, 0)).toFixed(1), ready: plan.filter(p => p.shots.some(s => s.status === 'ready')).length, toBuild: plan.filter(p => !p.shots.some(s => s.status === 'ready')).length };
  if (outFile) {
    fss.writeFileSync(outFile, JSON.stringify({ summary, plan }, null, 2));
    fss.writeFileSync(outFile.replace(/\.json$/, '.md'), toMarkdown(plan, summary));
  }
  return { summary, plan };
}

export function toMarkdown(plan, summary) {
  const BEAT_ZH = { presenter: '介绍人', list: '列举', contrast: '对比', number: '数字', chart: '图表', ranking: '排名', steps: '步骤', concept: '概念', process: '流程', timeline: '时间线', takeaway: '结论', quote: '引语', chapter: '章节', 'product-ui': '产品界面', evidence: '证据', transition: '转场' };
  const rows = plan.map(p => `| ${p.index} | ${p.start.toFixed(1)}–${p.end.toFixed(1)}s | ${p.text.replace(/\|/g, '｜')} | ${p.beats.map(b => BEAT_ZH[b] || b).join(' / ')} | ${p.shots.map(s => s.status === 'ready' ? `**${s.zh}** \`${s.id}\`` : `${s.zh}（需自建）`).join('<br>')} | ${p.build ? '✓' : '—'} |`);
  return `# B-roll 逐句镜头计划\n\n共 ${summary.lines} 句，${summary.totalSeconds} 秒；现成镜头 ${summary.ready} 句，需要自建 ${summary.toBuild} 句。\n\n| # | 时间 | 台词 | 句型 | 镜头 | 命令 |\n|---|---|---|---|---|---|\n${rows.join('\n')}\n\n生成命令见 plan.json 每条的 build 字段。每句先 \`--sheet\` 看拼图，再 \`--render\` 出片。\n`;
}
