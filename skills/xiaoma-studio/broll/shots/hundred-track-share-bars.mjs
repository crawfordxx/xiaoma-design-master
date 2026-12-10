import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "满轨占比条", "category": "图表数据", "beats": ["chart", "ranking"], "description": "最多五行轨道按占比填满，百分比同步跳动，领先者保持点亮。", "id": "hundred-track-share-bars", "nameEn": "Full Track Share Bars", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 78, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 125, "unit": "%", "label": "完播率"}, {"value": 81, "unit": "%", "label": "互动率"}, {"value": 78, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
