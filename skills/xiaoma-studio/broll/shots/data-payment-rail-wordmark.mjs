import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "支付看板登场", "category": "图表数据", "beats": ["product-ui", "chart"], "description": "字标沿发光轨道升起，落开后露出看板，两侧是请求卡与收据卡。", "id": "data-payment-rail-wordmark", "nameEn": "Payments Dashboard", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "占比", "unit": "%", "items": [{"label": "抖音", "value": 100}, {"label": "B 站", "value": 78}, {"label": "小红书", "value": 56}, {"label": "公众号", "value": 34}]};

export const OPTIONS = {"mode": "track", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
