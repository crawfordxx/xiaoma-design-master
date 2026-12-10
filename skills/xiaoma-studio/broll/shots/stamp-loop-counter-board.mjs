import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "反复盖章计数", "category": "图解步骤证据", "beats": ["number", "process"], "description": "同一个失败动作反复盖章，计数一路上涨，直到修正方案落下。", "id": "stamp-loop-counter-board", "nameEn": "Stamp Loop Counter", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 235, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 59, "unit": "万", "label": "QPS"}, {"value": 160, "unit": "%", "label": "可用性"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "float", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
