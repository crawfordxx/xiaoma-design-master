import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "圆角拖拽演示", "category": "图表数据", "beats": ["product-ui", "number"], "description": "拖动手柄把卡片圆角拉圆，读数跳到40，再落入九宫格。", "id": "data-corner-radius-drag", "nameEn": "Corner Radius Drag", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "响应", "note": "P95 180ms", "icon": "users", "value": "56", "unit": "%"}, {"title": "吞吐", "note": "1.2 万 QPS", "icon": "zap", "value": "63", "unit": "%"}, {"title": "错误率", "note": "0.02%", "icon": "heart", "value": "70", "unit": "%"}, {"title": "延迟", "note": "-40%", "icon": "star", "value": "77", "unit": "%"}, {"title": "成本", "note": "-37%", "icon": "clock", "value": "84", "unit": "%"}, {"title": "可用性", "note": "99.99%", "icon": "dollar", "value": "91", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 3, "badgeIndex": 4, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
