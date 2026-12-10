import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "三色柱状卡", "category": "图表数据", "beats": ["chart", "ranking"], "description": "三根高高的百分比柱依次生长计数，最高那根标签变成高亮胶囊。", "id": "three-color-vertical-columns", "nameEn": "Three Color Column Card", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 210, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 106, "unit": "%", "label": "完播率"}, {"value": 95, "unit": "%", "label": "互动率"}, {"value": 86, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
