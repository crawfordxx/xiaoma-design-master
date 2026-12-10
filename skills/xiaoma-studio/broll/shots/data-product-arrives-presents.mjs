import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "语音球开应用", "category": "图表数据", "beats": ["product-ui", "list"], "description": "镀铬圆球展开成语音应用，选好音色播放，窗口后仰回到标题下。", "id": "data-product-arrives-presents", "nameEn": "Voice Orb", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 161}, {"label": "转化", "value": 151}, {"label": "复购", "value": 141}, {"label": "口碑", "value": 131}, {"label": "效率", "value": 121}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
