import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "排名条虚线聚焦", "category": "图表数据", "beats": ["ranking", "chart"], "description": "横向排名条依次增长计数，虚线框加标签圈出榜首。", "id": "ranked-share-bars-dashed-focus", "nameEn": "Ranked Bars Dashed Focus", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "优化后", "values": [51, 62, 73, 84, 95, 106]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
