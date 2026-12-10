import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "基线增减柱状", "category": "图表数据", "beats": ["chart", "number"], "description": "三根柱对齐百点虚线基线，高出部分发光，不足落在下方。", "id": "indexed-three-column-delta-bars", "nameEn": "Indexed Baseline Delta Columns", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [40, 51, 62, 73, 84, 95]}, {"name": "上期", "values": [34, 45, 56, 67, 78, 89], "dashed": true}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "dual", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
