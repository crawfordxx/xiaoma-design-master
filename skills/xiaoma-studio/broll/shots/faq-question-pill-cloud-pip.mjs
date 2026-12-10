import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "提问云配主持", "category": "口播叠加", "beats": ["list", "ranking"], "description": "常见问题在圆形人像窗旁堆成一团，被问最多的一条亮起并显示次数。", "id": "faq-question-pill-cloud-pip", "nameEn": "Question Cloud with Host", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 129}, {"label": "转化", "value": 119}, {"label": "复购", "value": 109}, {"label": "口碑", "value": 99}, {"label": "效率", "value": 89}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "dual"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
