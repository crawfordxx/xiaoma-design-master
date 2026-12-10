import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "渠道堆叠增长", "category": "图表数据", "beats": ["chart", "timeline"], "description": "三个渠道的面积自左向右堆起，钉住一个事件，带动增长的渠道保持点亮。", "id": "stacked-area-volume-trend", "nameEn": "Stacked Channel Growth", "group": "line-chart", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [38, 49, 60, 71, 82, 93]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
