import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "参考成片对播", "category": "图表数据", "beats": ["contrast", "number"], "description": "参考与成片两竖屏并排播放，匹配分数同步往上数。", "id": "ref-vs-final-dual-vertical", "nameEn": "Reference vs Final Verticals", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "个人版", "items": ["只有你", "¥12/月", "2 分钟"]}, "right": {"title": "团队版", "items": ["最多 10 人", "¥48/月", "1 天"]}, "rows": [{"dimension": "获客", "a": "84", "b": "114"}, {"dimension": "转化", "a": "91", "b": "121"}, {"dimension": "复购", "a": "98", "b": "128"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
