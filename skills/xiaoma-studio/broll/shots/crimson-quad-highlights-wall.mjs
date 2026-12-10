import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "四大数字墙", "category": "图表数据", "beats": ["number", "takeaway"], "description": "一面浓烈色墙上四个大号头条数字同步跳升。", "id": "crimson-quad-highlights-wall", "nameEn": "Quad Highlights Number Wall", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 155, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 51, "unit": "%", "label": "完播率"}, {"value": 40, "unit": "%", "label": "互动率"}, {"value": 31, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "wall", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
