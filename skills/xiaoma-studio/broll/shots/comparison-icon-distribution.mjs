import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "图标分布扫掠", "category": "图表数据", "beats": ["chart", "list"], "description": "各行图标逐排铺满，镜头下扫后拉回看全分布。", "id": "comparison-icon-distribution", "nameEn": "Icon Distribution Sweep", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 173}, {"label": "B 站", "value": 163}, {"label": "小红书", "value": 153}, {"label": "公众号", "value": 143}, {"label": "视频号", "value": 133}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
