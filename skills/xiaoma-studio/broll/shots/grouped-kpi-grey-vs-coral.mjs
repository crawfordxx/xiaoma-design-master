import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "新旧双柱对比", "category": "图表数据", "beats": ["contrast", "chart"], "description": "每项指标一对灰色与亮色柱并排，旧法对新法，顶上盖章结论。", "id": "grouped-kpi-grey-vs-coral", "nameEn": "Paired KPI Columns", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "个人版", "items": ["只有你", "¥12/月", "2 分钟"]}, "right": {"title": "团队版", "items": ["最多 10 人", "¥48/月", "1 天"]}, "rows": [{"dimension": "获客", "a": "60", "b": "90"}, {"dimension": "转化", "a": "67", "b": "97"}, {"dimension": "复购", "a": "74", "b": "104"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
