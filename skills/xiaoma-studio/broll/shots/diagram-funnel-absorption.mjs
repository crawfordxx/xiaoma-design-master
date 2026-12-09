import { buildScene } from './_film-diagram-scenes-c.mjs';

export const defaults = {
  // 最多 7 条，每条 4 个字以内（横屏七列时卡片宽约 217px）。
  inputs: ['访谈片段', '口播素材', '屏幕录制', '现场花絮', '图文截图', '数据图表', '用户反馈'],
  countLabel: '条素材',
  processor: '一套剪辑流程',
  result: '一支完整成片',
  recipient: '每周固定更新',
};

export const meta = {
  zh: '漏斗吸收图',
  category: '图解步骤证据',
  beats: ['process', 'concept'],
  description: '散落的片段逐个掉进漏斗，经一道工序收束成一个结果。',
  id: 'diagram-funnel-absorption',
  nameEn: 'Funnel Absorption',
  group: 'diagram',
  duration: 6.5,
};

// 用户数据覆盖示例内容：空数组或缺失项回退到示例，保证满额版式不塌。
function fill(raw) {
  const out = { ...defaults };
  for (const [k, v] of Object.entries(raw || {})) {
    if (Array.isArray(defaults[k])) out[k] = Array.isArray(v) && v.length ? v : defaults[k];
    else if (v !== undefined && v !== null) out[k] = v;
  }
  return out;
}

export default function build(ctx) {
  const data = fill(ctx.data);
  const scene = buildScene('funnel-absorption', { ...ctx, data }, data);
  // 没给 output-image 时，工序胶囊里的缩略图占位图标缩到角上；这里让它居中。场景文件未改。
  // 两处修正（只在这个包装层）：① 卡片标签会跟着卡片飞进漏斗，飞行途中互相叠过是设计如此，标 data-decor 让 lint 不按静态文字查；
  // ② 副行（recipient）在原场景里落到原长之后才显完，把它的入场提前 0.6 秒并缩短到 0.45 秒，结束帧才读得全。
  const html = scene.html.replace(/class="fa-lab"/g, 'class="fa-lab" data-decor');
  const js = scene.js.replace(/tl\.from\("#fa-recipient",\{([^}]*)\},([\d.]+)\)/, (m, vars, t) => `tl.from("#fa-recipient",{${vars.replace(/duration:[\d.]+/, 'duration:0.45')}},${Math.max(0, +t - 0.6).toFixed(2)})`);
  return { ...scene, html, js, css: `${scene.css}.fa-thumb-img.fd-fallback{display:grid;place-items:center}.fa-thumb-img.fd-fallback .fd-icon{width:34px;height:34px}` };
}
