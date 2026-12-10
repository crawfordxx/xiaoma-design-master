import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "人像卡特质印章", "category": "口播叠加", "beats": ["presenter", "list"], "description": "人物卡在口播旁，四个优势依次盖章，最后盖下结论。", "id": "avatar-quad-trait-badges", "nameEn": "Profile Card Trait Stamps", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "45", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "52", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "59", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "66", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "73", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "80", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 4, "badgeIndex": 0, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
