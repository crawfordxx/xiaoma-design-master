import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "地球玫瑰图", "category": "图表数据", "beats": ["chart", "ranking"], "description": "小地球周围按地区占比绽开花瓣，领先者合计份额跳升。", "id": "globe-radial-rose-share", "nameEn": "Globe Rose Share Chart", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 150, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 46, "unit": "%", "label": "完播率"}, {"value": 35, "unit": "%", "label": "互动率"}, {"value": 26, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
