import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "能力对垒矩阵", "category": "图表数据", "beats": ["contrast", "list"], "description": "两款产品在同一组功能格上对打，勾与叉成对翻出，逐项比高低。", "id": "model-capability-grid-vs", "nameEn": "Capability Grid Face-Off", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "99", "b": "129"}, {"dimension": "B 站", "a": "106", "b": "136"}, {"dimension": "小红书", "a": "113", "b": "143"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "matrix", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
