import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "风格样片翻页", "category": "图表数据", "beats": ["list", "product-ui"], "description": "标题让位，画框连翻五种照片风格，参考图拖入提示词后出图并列展示。", "id": "data-mascot-style-examples", "nameEn": "Style Reel", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 216}, {"label": "转化", "value": 109}, {"label": "复购", "value": 99}, {"label": "口碑", "value": 89}, {"label": "效率", "value": 79}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
