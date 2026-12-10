import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "哪条帖子成交", "category": "口播叠加", "beats": ["presenter", "ranking"], "description": "光标变输入符敲出问题，高亮胶囊条打出答案，两条帖子落为候选，胜出者被圈出线索占比。", "id": "ui-typed-question-asks", "nameEn": "Which Post Sold", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "占比", "unit": "%", "items": [{"label": "获客", "value": 100}, {"label": "转化", "value": 78}, {"label": "复购", "value": 56}, {"label": "口碑", "value": 34}]};

export const OPTIONS = {"mode": "track", "orientation": "h", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
