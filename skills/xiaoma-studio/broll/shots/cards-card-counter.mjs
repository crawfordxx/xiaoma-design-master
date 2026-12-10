import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "卡片累加翻数", "category": "图解步骤证据", "beats": ["number", "list"], "description": "素材卡逐张落下，旁边的里程表滚动累加每张卡的数值。", "id": "cards-card-counter", "nameEn": "Card Tally Odometer", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "100", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "107", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "114", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "121", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "31", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "38", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "grid", "cols": 3, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
