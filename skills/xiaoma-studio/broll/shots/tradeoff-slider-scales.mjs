import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "三滑杆找平衡", "category": "图表数据", "beats": ["contrast", "concept"], "description": "三根滑杆在两个极端间来回摆动，最终停在中间的甜点上，用来讲清取舍。", "id": "tradeoff-slider-scales", "nameEn": "Tradeoff Slider Scales", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "107", "b": "137"}, {"dimension": "B 站", "a": "114", "b": "144"}, {"dimension": "小红书", "a": "121", "b": "151"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "sliders", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
