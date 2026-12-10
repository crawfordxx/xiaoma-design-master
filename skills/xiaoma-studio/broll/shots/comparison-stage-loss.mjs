import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "双漏斗流失道", "category": "图表数据", "beats": ["chart", "contrast"], "description": "两个漏斗同标尺逐级收窄，小旗标出流失最大处。", "id": "comparison-stage-loss", "nameEn": "Funnel Drop-Off Lanes", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "ms", "items": [{"label": "响应", "value": 214}, {"label": "吞吐", "value": 107}, {"label": "错误率", "value": 97}, {"label": "延迟", "value": 87}, {"label": "成本", "value": 77}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
