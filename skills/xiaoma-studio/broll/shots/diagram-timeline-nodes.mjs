import { buildScene } from './_film-diagram-scenes-c.mjs';

export const defaults = {
  // 每项 { date, caption }。date 建议 2–4 个字（竖屏字号 180px）；caption 建议 4 个字以内，竖屏五行时不会顶到下一行的日期。
  milestones: [
    { date: '1月', caption: '方向确定' },
    { date: '2月', caption: '首版上线' },
    { date: '3月', caption: '用户破千' },
    { date: '4月', caption: '流程跑通' },
    { date: '5月', caption: '稳定更新' },
  ],
};

export const meta = {
  zh: '时间轴逐点亮',
  category: '图解步骤证据',
  beats: ['timeline'],
  description: '进度沿单条轨道前行，里程碑节点逐个点亮并显出日期与说明。',
  id: 'diagram-timeline-nodes',
  nameEn: 'Timeline Nodes',
  group: 'diagram',
  duration: 6.6,
};

// 用户数据覆盖示例内容：空数组或缺失项回退到示例，保证满额版式不塌。
// builder 会先把示例并进 ctx.data，所以用“和示例逐项相同”判断用户有没有改过这份列表。
function fill(raw) {
  const out = { ...defaults };
  for (const [k, v] of Object.entries(raw || {})) {
    if (Array.isArray(defaults[k])) out[k] = Array.isArray(v) && v.length ? v : defaults[k];
    else if (v !== undefined && v !== null) out[k] = v;
  }
  // 直接给字符串时当作说明用。
  out.milestones = out.milestones.map(v => (typeof v === 'string' ? { caption: v } : v && typeof v === 'object' ? v : {}));
  return out;
}
const untouched = (value, sample) => JSON.stringify(value) === JSON.stringify(sample);

export default function build(ctx) {
  const data = fill(ctx.data);
  // 3:4 竖版更矮，五行时说明会压到下一行的日期；这种画幅下示例内容只取前三条。
  if (ctx.aspect === '3:4' && untouched(data.milestones, defaults.milestones)) data.milestones = defaults.milestones.slice(0, 3);
  return buildScene('timeline-nodes', { ...ctx, data }, data);
}
