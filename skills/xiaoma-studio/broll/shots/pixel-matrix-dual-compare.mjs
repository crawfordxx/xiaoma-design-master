import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "双像素网格对比", "category": "图表数据", "beats": ["contrast", "number"], "description": "同一个形状分别扫到细、粗两张像素网格上，中间数出密度差距。", "id": "pixel-matrix-dual-compare", "nameEn": "Twin Pixel Grid Compare", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "73", "b": "103"}, {"dimension": "B 站", "a": "80", "b": "110"}, {"dimension": "小红书", "a": "87", "b": "117"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
