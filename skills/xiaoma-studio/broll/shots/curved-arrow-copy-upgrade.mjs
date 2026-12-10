import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "弯箭头引实证", "category": "图表数据", "beats": ["contrast", "number"], "description": "含糊说法淡出，弧线箭头画向具体证据，关键数字高亮。", "id": "curved-arrow-copy-upgrade", "nameEn": "Curved Arrow Copy Upgrade", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [57, 68, 79, 90, 101, 112]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
