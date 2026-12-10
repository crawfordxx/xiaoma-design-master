import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "反色清单格", "category": "图解步骤证据", "beats": ["steps", "list"], "description": "任务格里每完成一项，格子翻成反色并落勾。", "id": "checklist-bento-invert-grid", "nameEn": "Inverting Checklist Grid", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "60", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "67", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "74", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "81", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "88", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "95", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "bento", "cols": 3, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
