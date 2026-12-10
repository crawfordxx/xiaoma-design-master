import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "阵营旗牌对立", "category": "图表数据", "beats": ["contrast", "ranking"], "description": "笔刷标题压在国旗牌上，各国盖章立场，分成两派阵营。", "id": "flag-coalition-stance-plaques", "nameEn": "Stance Headline Flag Plaques", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "ms", "items": [{"label": "响应", "value": 191}, {"label": "吞吐", "value": 181}, {"label": "错误率", "value": 171}, {"label": "延迟", "value": 161}, {"label": "成本", "value": 54}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
