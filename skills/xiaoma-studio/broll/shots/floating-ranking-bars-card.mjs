import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "实拍浮层排行卡", "category": "图表数据", "beats": ["ranking", "chart"], "description": "排行卡浮在实拍画面上，条形增长、数值同步往上数。", "id": "floating-ranking-bars-card", "nameEn": "Floating Ranking Over Footage", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "ms", "items": [{"label": "响应", "value": 213}, {"label": "吞吐", "value": 106}, {"label": "错误率", "value": 96}, {"label": "延迟", "value": 86}, {"label": "成本", "value": 76}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
