import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "营收看板展开", "category": "图表数据", "beats": ["number", "chart"], "description": "词句聚焦收成应用图标，营收看板推近，计数翻滚并滚到高收益内容。", "id": "data-metric-board-introduced", "nameEn": "Revenue Dashboard", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 241, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 65, "unit": "万", "label": "QPS"}, {"value": 166, "unit": "%", "label": "可用性"}, {"value": 107, "unit": "%", "label": "成本下降"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
