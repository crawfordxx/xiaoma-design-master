import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "色板弹出", "category": "图表数据", "beats": ["chart", "list"], "description": "一个点甩入炸成色卡，九宫色板铺满波动，落定带导出按钮。", "id": "data-dot-pops-colour", "nameEn": "Palette Pop", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "84", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "91", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "98", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "105", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "112", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "119", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 3, "badgeIndex": 4, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
