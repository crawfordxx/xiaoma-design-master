import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "口播配回应划线", "category": "口播叠加", "beats": ["presenter", "list"], "description": "口播占半屏，高亮条在另一侧逐行扫过短回应。", "id": "split-response-spotlight", "nameEn": "Response Line Spotlight", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "ms", "items": [{"label": "响应", "value": 150}, {"label": "吞吐", "value": 140}, {"label": "错误率", "value": 130}, {"label": "延迟", "value": 120}, {"label": "成本", "value": 110}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
