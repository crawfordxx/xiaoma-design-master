import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "越线冲量条", "category": "图表数据", "beats": ["chart", "number"], "description": "进度条涨到目标线后继续冲过去，显示超额完成。", "id": "comparison-target-overrun", "nameEn": "Goal Line Overrun Bar", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "优化后", "values": [56, 67, 78, 89, 100, 111]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}], "threshold": {"value": 30, "label": "目标"}};

export const OPTIONS = {"style": "line", "presenter": "none", "threshold": {"value": 30, "label": "目标"}};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
