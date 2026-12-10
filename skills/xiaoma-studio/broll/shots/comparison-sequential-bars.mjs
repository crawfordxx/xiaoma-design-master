import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "逐柱攀升", "category": "图表数据", "beats": ["chart", "number"], "description": "柱子逐根升起并计数，峰值保持高亮。", "id": "comparison-sequential-bars", "nameEn": "Sequential Column Rise", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 211, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 107, "unit": "%", "label": "完播率"}, {"value": 96, "unit": "%", "label": "互动率"}, {"value": 87, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
