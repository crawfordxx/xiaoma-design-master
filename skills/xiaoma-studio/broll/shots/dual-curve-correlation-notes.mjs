import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "双线相关性", "category": "图表数据", "beats": ["chart", "timeline"], "description": "两条线同步画出，相关系数跳升，两处批注标出转折点。", "id": "dual-curve-correlation-notes", "nameEn": "Twin Line Correlation", "group": "line-chart", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [81, 92, 103, 114, 125, 136]}, {"name": "上期", "values": [75, 86, 97, 108, 119, 130], "dashed": true}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "dual", "presenter": "dual"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
