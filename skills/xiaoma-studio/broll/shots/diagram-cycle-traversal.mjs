import { buildScene } from './_film-diagram-scenes-c.mjs';

export const defaults = {
  // 最多 5 站。节点文字给 2 个字：竖屏椭圆小，字多了节点框会把环线盖没。
  nodes: ['假设', '实验', '观察', '记录', '复盘'],
  // 轮次标签一次只显示一个，最多 3 轮；每多一轮原长多约 5.4 秒（三轮 16.9 秒，超出单句 12 秒上限）。
  // statuses 与 nodes 一一对应，最多取节点数。
  rounds: ['第一轮', '第二轮'],
  statuses: ['假设已写清', '实验已跑完', '结果已看到', '记录已入库', '结论已更新'],
};

export const meta = {
  zh: '环形状态流转',
  category: '图解步骤证据',
  beats: ['process', 'steps'],
  description: '活动沿环形轨道逐站绕行，旁边的轮次日志逐格点亮，再换下一轮。',
  id: 'diagram-cycle-traversal',
  nameEn: 'Cycle Traversal',
  group: 'diagram',
  duration: 11.5,
};

// 用户数据覆盖示例内容：空数组或缺失项回退到示例，保证满额版式不塌。
// builder 会先把示例并进 ctx.data，所以用“和示例逐项相同”判断用户有没有改过这份列表。
function fill(raw) {
  const out = { ...defaults };
  for (const [k, v] of Object.entries(raw || {})) {
    if (Array.isArray(defaults[k])) out[k] = Array.isArray(v) && v.length ? v : defaults[k];
    else if (v !== undefined && v !== null) out[k] = v;
  }
  return out;
}
const untouched = (value, sample) => JSON.stringify(value) === JSON.stringify(sample);

export default function build(ctx) {
  const data = fill(ctx.data);
  // 3:4 竖版更矮，五站的圆环会被日志挤成一团；这种画幅下示例内容只取前三站（状态随节点数截断）。
  if (ctx.aspect === '3:4' && untouched(data.nodes, defaults.nodes)) data.nodes = defaults.nodes.slice(0, 3);
  const scene = buildScene('cycle-traversal', { ...ctx, data }, data);
  // 日志行里的小圆编号（01…）在换轮时新旧两轮交叉淡入淡出、位置重合，是设计如此；标成装饰，lint 不按静态文字查重叠与对比度。
  return { ...scene, html: scene.html.replace(/class="cy-chip"/g, 'class="cy-chip" data-decor') };
}
