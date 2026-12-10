import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "最新份额优先柱", "category": "图表数据", "beats": ["chart", "timeline", "number"], "description": "百分比堆叠柱先填最新周期并计数，再补历史。", "id": "comparison-latest-history", "nameEn": "Latest First Share Columns", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 14, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 61, "unit": "%", "label": "完播率"}, {"value": 17, "unit": "%", "label": "互动率"}, {"value": 14, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
