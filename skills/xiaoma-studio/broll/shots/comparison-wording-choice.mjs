import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "文案优劣框选", "category": "图表数据", "beats": ["contrast", "quote"], "description": "两行文案上下出现，更强的一行被框选并打勾。", "id": "comparison-wording-choice", "nameEn": "Wording Choice Strips", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 145}, {"label": "转化", "value": 135}, {"label": "复购", "value": 125}, {"label": "口碑", "value": 115}, {"label": "效率", "value": 105}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
