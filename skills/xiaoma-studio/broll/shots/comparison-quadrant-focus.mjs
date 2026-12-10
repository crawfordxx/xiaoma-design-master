import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "象限聚焦", "category": "图表数据", "beats": ["chart", "contrast"], "description": "散点落上两轴图，某一象限亮起，其余变暗。", "id": "comparison-quadrant-focus", "nameEn": "Quadrant Focus", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "个人版", "items": ["只有你", "¥12/月", "2 分钟"]}, "right": {"title": "团队版", "items": ["最多 10 人", "¥48/月", "1 天"]}, "rows": [{"dimension": "获客", "a": "153", "b": "183"}, {"dimension": "转化", "a": "63", "b": "93"}, {"dimension": "复购", "a": "70", "b": "100"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "quadrant", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
