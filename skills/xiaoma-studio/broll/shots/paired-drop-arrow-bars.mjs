import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "双柱降价箭头", "category": "图表数据", "beats": ["chart", "contrast"], "description": "标价与实付双柱同升，实付柱下落，红箭头标出每刀。", "id": "paired-drop-arrow-bars", "nameEn": "Paired Bars with Drop Arrows", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "ms", "items": [{"label": "响应", "values": [141, 111]}, {"label": "吞吐", "values": [131, 101]}, {"label": "错误率", "values": [121, 91]}, {"label": "延迟", "values": [111, 81]}, {"label": "成本", "values": [101, 71]}], "series": ["优化后", "优化前"]};

export const OPTIONS = {"mode": "grouped", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
