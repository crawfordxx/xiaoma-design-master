import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "步骤卡转章节", "category": "图解步骤证据", "beats": ["steps", "chapter"], "description": "高亮扫过相连的步骤卡，卡片推开让位给大章节标题。", "id": "cards-steps-title", "nameEn": "Step Cards to Chapter", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "118", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "125", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "35", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "42", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "49", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "56", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "grid", "cols": 3, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
