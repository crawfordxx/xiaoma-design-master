import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "四号选项卡", "category": "口播叠加", "beats": ["presenter", "list"], "description": "口播人像旁落下四张编号选项卡，最后选中其中一张。", "id": "quad-numbered-formfactor-grid", "nameEn": "Presenter With Four Options", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "响应", "note": "P95 180ms", "icon": "users", "value": "46", "unit": "%"}, {"title": "吞吐", "note": "1.2 万 QPS", "icon": "zap", "value": "53", "unit": "%"}, {"title": "错误率", "note": "0.02%", "icon": "heart", "value": "60", "unit": "%"}, {"title": "延迟", "note": "-40%", "icon": "star", "value": "67", "unit": "%"}, {"title": "成本", "note": "-37%", "icon": "clock", "value": "74", "unit": "%"}, {"title": "可用性", "note": "99.99%", "icon": "dollar", "value": "81", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 4, "badgeIndex": 0, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
