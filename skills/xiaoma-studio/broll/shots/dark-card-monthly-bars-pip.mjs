import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "月度爬升柱", "category": "口播叠加", "beats": ["chart", "timeline"], "description": "深色卡片上月度柱逐根爬升，峰顶打标签，旁有圆形人像窗。", "id": "dark-card-monthly-bars-pip", "nameEn": "Rising Bars Presenter Circle", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 169}, {"label": "B 站", "value": 159}, {"label": "小红书", "value": 149}, {"label": "公众号", "value": 139}, {"label": "视频号", "value": 129}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "circle"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
