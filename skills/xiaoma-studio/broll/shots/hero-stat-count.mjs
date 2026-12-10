import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "主数字滚动", "category": "图表数据", "beats": ["number", "takeaway"], "description": "一个大数字滚到位停住，配短标签和事实小签。", "id": "hero-stat-count", "nameEn": "Hero Number Count-Up", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 266, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 90, "unit": "万", "label": "QPS"}, {"value": 191, "unit": "%", "label": "可用性"}, {"value": 132, "unit": "%", "label": "成本下降"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
