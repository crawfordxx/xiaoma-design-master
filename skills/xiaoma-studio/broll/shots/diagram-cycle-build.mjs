import { buildScene } from './_film-diagram-scenes-d.mjs';

export const defaults = {
  // 最多 5 个节点。节点文字给 2 个字单行；4 个字会在圆盘下排成两行，顶部节点会顶出上安全线。
  nodes: ['目标', '计划', '执行', '检查', '复盘'],
  // 闭环合拢时落在圆心的对勾下方；竖屏时改为圆环上方的标题。留空则只有对勾。
  center: '完成闭环',
};

export const meta = {
  zh: '闭环循环搭建',
  category: '图解步骤证据',
  beats: ['process', 'steps'],
  description: '各步骤沿圆环逐段接上，闭环合拢时落下一枚对勾。',
  id: 'diagram-cycle-build',
  nameEn: 'Cycle Build',
  group: 'diagram',
  duration: 7.15,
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
  return buildScene('cycle-build', { ...ctx, data });
}
