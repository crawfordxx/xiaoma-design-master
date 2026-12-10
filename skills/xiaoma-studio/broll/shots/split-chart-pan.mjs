import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "口播旁图表横扫", "category": "口播叠加", "beats": ["presenter", "chart"], "description": "口播占半屏，超大条形图沿柱横向平移，停在标注数值上。", "id": "split-chart-pan", "nameEn": "Chart Viewport Scan", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 135}, {"label": "B 站", "value": 125}, {"label": "小红书", "value": 115}, {"label": "公众号", "value": 105}, {"label": "视频号", "value": 95}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
