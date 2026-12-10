import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "长短对比收拢", "category": "图表数据", "beats": ["contrast", "chart"], "description": "两条长片缩到一侧，一条短片落在旁边，讲长与短。", "id": "comparison-document-collapse", "nameEn": "Long to Short Collapse", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "131", "b": "161"}, {"dimension": "B 站", "a": "138", "b": "168"}, {"dimension": "小红书", "a": "145", "b": "175"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
