import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "便签改计分条", "category": "图表数据", "beats": ["contrast", "chart"], "description": "加分减分行各成条形，一张便签改掉一个词后，条形随之挪动。", "id": "score-bars-stickynote-fix", "nameEn": "Score Bars and Sticky Fix", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 178}, {"label": "转化", "value": 168}, {"label": "复购", "value": 158}, {"label": "口碑", "value": 148}, {"label": "效率", "value": 138}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
