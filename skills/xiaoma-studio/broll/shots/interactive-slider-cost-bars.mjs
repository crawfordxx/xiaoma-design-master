import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "滑块算价条", "category": "图表数据", "beats": ["number", "chart"], "description": "滑块往上拖，大数字总价和两根方案条实时重算，用来比价。", "id": "interactive-slider-cost-bars", "nameEn": "Slider-Driven Cost Bars", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "个人版", "items": ["只有你", "¥12/月", "2 分钟"]}, "right": {"title": "团队版", "items": ["最多 10 人", "¥48/月", "1 天"]}, "rows": [{"dimension": "获客", "a": "133", "b": "163"}, {"dimension": "转化", "a": "140", "b": "170"}, {"dimension": "复购", "a": "147", "b": "177"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "sliders", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
