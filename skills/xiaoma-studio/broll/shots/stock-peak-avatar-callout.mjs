import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "头像峰值线", "category": "口播叠加", "beats": ["chart", "number"], "description": "价格线一路画出，头像图钉沿线爬到峰顶，涨幅数字同步跳升。", "id": "stock-peak-avatar-callout", "nameEn": "Avatar Peak Line Chart", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 212, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 108, "unit": "%", "label": "完播率"}, {"value": 97, "unit": "%", "label": "互动率"}, {"value": 88, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
