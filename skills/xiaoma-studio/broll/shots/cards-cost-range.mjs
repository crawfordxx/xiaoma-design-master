import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "费用合并区间", "category": "图解步骤证据", "beats": ["number", "list"], "description": "两张费用卡相加，低高两项合计滚成一个大区间。", "id": "cards-cost-range", "nameEn": "Cost Cards to Range", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 202, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 98, "unit": "%", "label": "完播率"}, {"value": 87, "unit": "%", "label": "互动率"}, {"value": 78, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
