import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "百分百占比条", "category": "图表数据", "beats": ["chart", "takeaway"], "description": "一根横条从左到右填满，各份额依次计数，末尾落一句结论。", "id": "hundred-percent-distribution-bar", "nameEn": "Single 100% Share Bar", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 228, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 124, "unit": "%", "label": "完播率"}, {"value": 113, "unit": "%", "label": "互动率"}, {"value": 104, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
