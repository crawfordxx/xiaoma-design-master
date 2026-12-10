import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "实虚线分叉", "category": "图表数据", "beats": ["chart", "contrast"], "description": "实线急升甩开平静的虚线基线，括号量出越拉越大的差。", "id": "solid-dashed-divergence-curve", "nameEn": "Solid vs Dashed Divergence", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "优化后", "values": [19, 30, 41, 52, 63, 74]}, {"name": "优化前", "values": [13, 24, 35, 46, 57, 68], "dashed": true}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "dual", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
