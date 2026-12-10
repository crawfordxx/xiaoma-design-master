import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "摘录数字弹出", "category": "图表数据", "beats": ["number", "evidence"], "description": "报告里一行先被高亮，其中的关键数字炸出成一张立体贴纸。", "id": "dark-excerpt-3d-stat-pop", "nameEn": "Excerpt 3D Stat Pop", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 107, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 57, "unit": "%", "label": "完播率"}, {"value": 13, "unit": "%", "label": "互动率"}, {"value": 10, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
