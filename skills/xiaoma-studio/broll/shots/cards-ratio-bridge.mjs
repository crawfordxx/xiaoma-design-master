import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "两侧比率翻转", "category": "图解步骤证据", "beats": ["number", "chart"], "description": "人数与用量之间的比率滚动计数，越过目标即变色。", "id": "cards-ratio-bridge", "nameEn": "Ratio Between Two Sides", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 95, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 142, "unit": "%", "label": "完播率"}, {"value": 98, "unit": "%", "label": "互动率"}, {"value": 95, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
