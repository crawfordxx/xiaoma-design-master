import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "创作者评分榜", "category": "图表数据", "beats": ["ranking", "number"], "description": "四张创作者卡片被评分后重排成榜，冠军让位，版税流水与总额上爬。", "id": "data-ranks-creator-designs", "nameEn": "Creator Ranking", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 259, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 83, "unit": "万", "label": "QPS"}, {"value": 184, "unit": "%", "label": "可用性"}, {"value": 125, "unit": "%", "label": "成本下降"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
