import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "倍率括号条", "category": "图表数据", "beats": ["chart", "number"], "description": "两根条同一标尺生长，括号把差距折成一个大倍数。", "id": "comparison-ratio-bars", "nameEn": "Ratio Bars", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 158}, {"label": "转化", "value": 148}, {"label": "复购", "value": 138}, {"label": "口碑", "value": 128}, {"label": "效率", "value": 118}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
