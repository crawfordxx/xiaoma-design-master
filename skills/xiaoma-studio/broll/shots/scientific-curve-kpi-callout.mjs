import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "测试曲线指标卡", "category": "图表数据", "beats": ["number", "chart"], "description": "两张指标卡数字滚动，测试曲线边画边在越过阈值处打点标注。", "id": "scientific-curve-kpi-callout", "nameEn": "Test Curve KPI Callout", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "优化后", "values": [83, 94, 105, 116, 127, 138]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}], "threshold": {"value": 30, "label": "目标"}};

export const OPTIONS = {"style": "line", "presenter": "none", "threshold": {"value": 30, "label": "目标"}};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
