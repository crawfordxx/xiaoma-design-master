import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "柱线组合图", "category": "图表数据", "beats": ["chart", "timeline"], "description": "销售柱升起并标数值，上方画出增长线并标出峰值。", "id": "dual-axis-bar-line-combo", "nameEn": "Bars With Growth Line", "group": "line-chart", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [30, 41, 52, 63, 74, 85]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "dual"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
