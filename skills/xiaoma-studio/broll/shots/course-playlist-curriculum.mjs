import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "课程播放单", "category": "口播叠加", "beats": ["presenter", "list"], "description": "课程封面带着主讲人，旁边是按色分类的课时表，正在播放逐条移到当前课。", "id": "course-playlist-curriculum", "nameEn": "Course Playlist Card", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 138}, {"label": "转化", "value": 128}, {"label": "复购", "value": 118}, {"label": "口碑", "value": 108}, {"label": "效率", "value": 98}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
