import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "折线画趋势", "category": "口播叠加", "beats": ["chart", "number"], "description": "数据线逐点画出，总变化同步计数，虚线趋势最后落定。", "id": "comparison-line-trend", "nameEn": "Line and Trend Draw", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 274, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 1, "unit": "万", "label": "QPS"}, {"value": 102, "unit": "%", "label": "可用性"}, {"value": 43, "unit": "%", "label": "成本下降"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
