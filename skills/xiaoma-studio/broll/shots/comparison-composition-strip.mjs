import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "百分比构成条", "category": "图表数据", "beats": ["chart", "number"], "description": "各分段依次填满一条百分之百的横条，占比数字同步跳动。", "id": "comparison-composition-strip", "nameEn": "Composition Strip", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 194, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 90, "unit": "%", "label": "完播率"}, {"value": 79, "unit": "%", "label": "互动率"}, {"value": 70, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "left-strip"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
