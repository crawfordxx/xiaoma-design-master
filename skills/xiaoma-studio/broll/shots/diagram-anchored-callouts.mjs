import { buildScene } from './_film-diagram-scenes-d.mjs';

export const defaults = {
  // 最多 3 步，每步 3 个字以内（单行）；callouts 与 steps 一一对应。
  // 注解每条 6 个字以内可单行，7–8 个字会折成 6+2，末行只剩两个字。
  steps: ['定目标', '找证据', '下结论'],
  callouts: ['先写清问题', '三类来源交叉', '明确下一步'],
};

export const meta = {
  zh: '步骤引线标注',
  category: '图解步骤证据',
  beats: ['steps'],
  description: '三个步骤排在同一块底板上，弧形引线依次牵出简短注解。',
  id: 'diagram-anchored-callouts',
  nameEn: 'Anchored Callouts',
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
  return buildScene('anchored-callouts', { ...ctx, data });
}
