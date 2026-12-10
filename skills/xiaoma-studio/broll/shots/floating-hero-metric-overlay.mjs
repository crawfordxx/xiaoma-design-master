import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "主指标悬浮卡", "category": "图表数据", "beats": ["number", "list"], "description": "大数字在产品实拍上方滚动上涨，下方三枚规格小标签依次浮现。", "id": "floating-hero-metric-overlay", "nameEn": "Floating Hero Metric", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 62, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 109, "unit": "%", "label": "完播率"}, {"value": 65, "unit": "%", "label": "互动率"}, {"value": 62, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
