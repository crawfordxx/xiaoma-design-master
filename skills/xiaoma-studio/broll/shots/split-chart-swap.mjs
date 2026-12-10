import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "图表口播换位", "category": "口播叠加", "beats": ["presenter", "chart"], "description": "折线图与讲者分屏，第二条线画出时两边互换位置。", "id": "split-chart-swap", "nameEn": "Chart Presenter Swap", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "ms", "items": [{"label": "响应", "value": 163}, {"label": "吞吐", "value": 153}, {"label": "错误率", "value": 143}, {"label": "延迟", "value": 133}, {"label": "成本", "value": 123}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
