import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "搜索栏三连数", "category": "图表数据", "beats": ["number", "chart"], "description": "搜索栏里敲入网址，下方三个大数字依次跳起。", "id": "tool-hero-stat-trio", "nameEn": "Search Bar Stat Trio", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 12, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 59, "unit": "%", "label": "完播率"}, {"value": 15, "unit": "%", "label": "互动率"}, {"value": 12, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
