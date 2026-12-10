import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "双曲线对决", "category": "图表数据", "beats": ["chart", "contrast"], "description": "左右两块测试面板同时画曲线并计数，胜者亮起。", "id": "dual-curve-benchmark-pk", "nameEn": "Dual Curve Face-Off", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [94, 105, 116, 30, 41, 52]}, {"name": "上期", "values": [88, 99, 110, 24, 35, 46], "dashed": true}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "dual", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
