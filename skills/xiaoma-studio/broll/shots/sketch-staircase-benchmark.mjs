import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "手绘阶梯跑分", "category": "图表数据", "beats": ["ranking", "number"], "description": "手绘台阶按分数升高，新款落在顶端，适合展示生成能力对比。", "id": "sketch-staircase-benchmark", "nameEn": "Sketch Staircase Benchmark", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "个人版", "items": ["只有你", "¥12/月", "2 分钟"]}, "right": {"title": "团队版", "items": ["最多 10 人", "¥48/月", "1 天"]}, "rows": [{"dimension": "获客", "a": "97", "b": "127"}, {"dimension": "转化", "a": "104", "b": "134"}, {"dimension": "复购", "a": "111", "b": "141"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
