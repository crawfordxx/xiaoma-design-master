import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "四格优先落牌", "category": "图解步骤证据", "beats": ["list", "ranking"], "description": "四张图片卡填满二乘二网格，带强调徽章的优先项最后落位。", "id": "cards-grid-priority", "nameEn": "Grid with Priority Reveal", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "响应", "note": "P95 180ms", "icon": "users", "value": "73", "unit": "%"}, {"title": "吞吐", "note": "1.2 万 QPS", "icon": "zap", "value": "80", "unit": "%"}, {"title": "错误率", "note": "0.02%", "icon": "heart", "value": "87", "unit": "%"}, {"title": "延迟", "note": "-40%", "icon": "star", "value": "94", "unit": "%"}, {"title": "成本", "note": "-37%", "icon": "clock", "value": "101", "unit": "%"}, {"title": "可用性", "note": "99.99%", "icon": "dollar", "value": "108", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "fan", "cols": 2, "badgeIndex": 0, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
