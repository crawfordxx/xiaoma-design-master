import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "街机分数对话框", "category": "图表数据", "beats": ["number", "takeaway"], "description": "街机式分数跳动，再由游戏对话框逐字打出一句话。", "id": "arcade-score-rpg-dialog", "nameEn": "Arcade Score and RPG Dialog", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 199, "unit": "ms", "label": "P95 延迟", "note": "示例"}, {"value": 23, "unit": "万", "label": "QPS"}, {"value": 124, "unit": "%", "label": "可用性"}, {"value": 65, "unit": "%", "label": "成本下降"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
