import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "状态流配环图", "category": "口播叠加", "beats": ["number", "chart"], "description": "状态列表旁圆环填到一个占比，配圆形人像窗，突出一个数字。", "id": "status-feed-donut-kpi-pip", "nameEn": "Status Feed and Donut KPI", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 23, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 70, "unit": "%", "label": "完播率"}, {"value": 26, "unit": "%", "label": "互动率"}, {"value": 23, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "circle"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
