import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "高亮榜首条形榜", "category": "图表数据", "beats": ["ranking", "chart"], "description": "按名次排的条形图，领先者用强调色点亮，并带一条及格线。", "id": "top-highlighted-bar-leaderboard", "nameEn": "Top-Lit Bar Leaderboard", "group": "line-chart", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "优化后", "values": [52, 63, 74, 85, 96, 107]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
