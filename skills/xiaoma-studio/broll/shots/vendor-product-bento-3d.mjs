import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "斜置配对便当格", "category": "图解步骤证据", "beats": ["contrast", "concept"], "description": "倾斜3D便当格里两张品牌卡并排，两侧列出对手。", "id": "vendor-product-bento-3d", "nameEn": "Tilted Pairing Bento", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "99", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "106", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "113", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "120", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "30", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "37", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "bento", "cols": 3, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
