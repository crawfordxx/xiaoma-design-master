import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "单位换算倍数", "category": "图表数据", "beats": ["number", "concept"], "description": "单位换算配熟悉参照定尺，图标数出大了多少倍。", "id": "unit-scale-equivalence-board", "nameEn": "Unit Scale Icon Multiplier", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 142}, {"label": "B 站", "value": 132}, {"label": "小红书", "value": 122}, {"label": "公众号", "value": 112}, {"label": "视频号", "value": 102}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
