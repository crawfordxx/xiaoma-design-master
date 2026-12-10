import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "巨塔压轴对比", "category": "图表数据", "beats": ["chart", "number"], "description": "小柱先长，随后巨塔和总量猛窜，拉开体量差距。", "id": "tam-scale-dwarfing-towers", "nameEn": "Dwarfing Tower Comparison", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "129", "b": "159"}, {"dimension": "B 站", "a": "136", "b": "166"}, {"dimension": "小红书", "a": "143", "b": "173"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
