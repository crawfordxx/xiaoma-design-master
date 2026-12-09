import { buildScene } from './_film-diagram-scenes-d.mjs';

export const defaults = {
  oldState: '手动整理',
  newState: '自动汇总',
  // 最多 4 条，每条 8 个字以内。
  points: ['省下重复劳动', '结果随时可查', '出错概率更低', '上手只需一天'],
};

export const meta = {
  zh: '新旧交接讲解',
  category: '图解步骤证据',
  beats: ['process', 'list'],
  description: '旧状态用箭头交接给新状态，镜头推过去，要点逐条打勾浮现。',
  id: 'diagram-handoff-explain',
  nameEn: 'Handoff Explain',
  group: 'diagram',
  duration: 6.8,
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
  return buildScene('handoff-explain', { ...ctx, data });
}
