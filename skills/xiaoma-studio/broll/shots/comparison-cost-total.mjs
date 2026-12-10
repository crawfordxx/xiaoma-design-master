import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "账本合计数", "category": "口播叠加", "beats": ["list", "number"], "description": "开销一行行堆成大账本，横线合计计数到精确总数。", "id": "comparison-cost-total", "nameEn": "Cost Ledger Total", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 256, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 80, "unit": "万", "label": "QPS"}, {"value": 181, "unit": "%", "label": "可用性"}, {"value": 122, "unit": "%", "label": "成本下降"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
