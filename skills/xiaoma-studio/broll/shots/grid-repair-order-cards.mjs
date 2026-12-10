import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "四路工单归队", "category": "发布片场景", "beats": ["list", "ranking"], "description": "邮件、来电、表单、前台四张请求卡依次落地，镜头拉远后按紧急度重排。", "id": "grid-repair-order-cards", "nameEn": "One Queue", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "119", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "126", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "36", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "43", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "50", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "57", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "grid", "badgeIndex": 0, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
