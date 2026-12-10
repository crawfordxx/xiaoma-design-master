import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "侧条降幅表", "category": "口播叠加", "beats": ["contrast", "number"], "description": "讲者占满侧边竖条，红色条和负数标出哪些指标掉了。", "id": "left-strip-negative-delta-table", "nameEn": "Presenter Strip Drop Table", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 275, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 2, "unit": "万", "label": "QPS"}, {"value": 103, "unit": "%", "label": "可用性"}, {"value": 44, "unit": "%", "label": "成本下降"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "left-strip"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
