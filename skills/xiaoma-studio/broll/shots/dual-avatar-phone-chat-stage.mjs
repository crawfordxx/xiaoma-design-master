import { build as arch } from './arch/ui-phone.mjs';

export const meta = {"zh": "双人手机对话", "category": "口播叠加", "beats": ["presenter", "contrast"], "description": "手机两侧分别是客户卡与主持卡，各自消息到达时亮起。", "id": "dual-avatar-phone-chat-stage", "nameEn": "Two Sides Phone Chat", "group": "ui-phone", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"app": "清单", "screen": {"ring": {"value": 123, "label": "今日目标"}, "list": ["晨跑 5 公里", "读书 30 分钟", "写 500 字"], "notifications": [{"title": "订单已发货", "note": "刚刚"}, {"title": "有人评论了你", "note": "2 分钟前"}], "balance": {"value": "12480", "unit": "元"}}, "callouts": [{"label": "每日目标"}, {"label": "清单打勾"}]};

export const OPTIONS = {"style": "app", "approve": false, "presenter": "dual"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
