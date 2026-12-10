import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "网址擦入展开", "category": "图表数据", "beats": ["product-ui", "list"], "description": "网址擦入放大浏览器地址栏，镜头拉远，网页滚到行程卡片并落到双端。", "id": "data-website-url-headline", "nameEn": "URL Reveal", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "优化后", "values": [12, 23, 34, 45, 56, 67]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
