import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "手机人像配仪表格", "category": "口播叠加", "beats": ["number", "chart"], "description": "口播人像嵌在手机里，旁边四张仪表卡逐一填满并跳数。", "id": "dual-channel-gauge-grid", "nameEn": "Phone and Gauge Grid", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 178, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 74, "unit": "%", "label": "完播率"}, {"value": 63, "unit": "%", "label": "互动率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "float", "presenter": "dual"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
