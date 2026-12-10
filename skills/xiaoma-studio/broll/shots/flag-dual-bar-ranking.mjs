import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "国旗条形榜", "category": "图表数据", "beats": ["ranking", "chart"], "description": "带国旗的横条逐行填满各国份额、数字同步滚动，榜首一行被单独点出。", "id": "flag-dual-bar-ranking", "nameEn": "Flag Split Bar Ranking", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 55, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 102, "unit": "%", "label": "完播率"}, {"value": 58, "unit": "%", "label": "互动率"}, {"value": 55, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
