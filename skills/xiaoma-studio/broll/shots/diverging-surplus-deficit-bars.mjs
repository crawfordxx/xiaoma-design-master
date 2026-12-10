import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "盈亏对开条", "category": "图表数据", "beats": ["contrast", "chart"], "description": "条形从零线向左右伸展，对比顺差与逆差，适合贸易或现金流。", "id": "diverging-surplus-deficit-bars", "nameEn": "Diverging Surplus and Deficit Bars", "group": "line-chart", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [17, 28, 39, 50, 61, 72]}, {"name": "上期", "values": [11, 22, 33, 44, 55, 66], "dashed": true}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "dual", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
