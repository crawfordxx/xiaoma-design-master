import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "口播配三态清单", "category": "口播叠加", "beats": ["presenter", "list"], "description": "口播占半屏，高亮条逐条下移三句陈述，各盖上是、可能、否的印章。", "id": "split-status-focus", "nameEn": "Split Status Checklist", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 178}, {"label": "转化", "value": 168}, {"label": "复购", "value": 158}, {"label": "口碑", "value": 148}, {"label": "效率", "value": 138}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
