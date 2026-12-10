import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "评分行聚焦", "category": "图解步骤证据", "beats": ["ranking", "evidence"], "description": "三项评分条填满，关键项被框住其余变暗，结论落地。", "id": "dark-scorecard-row-spotlight", "nameEn": "Scorecard Row Spotlight", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 259, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 83, "unit": "万", "label": "QPS"}, {"value": 184, "unit": "%", "label": "可用性"}, {"value": 125, "unit": "%", "label": "成本下降"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
