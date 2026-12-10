import { build as arch } from './arch/ui-phone.mjs';

export const meta = {"zh": "手机一键批准", "category": "产品UI", "beats": ["product-ui", "process"], "description": "桌面端任务停在等待批准，手机通知弹出批准单，点一下运行，任务和后续队列全部跑完。", "id": "ui-phone-notification-approves", "nameEn": "Phone Approval", "group": "ui-phone", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"app": "清单", "screen": {"ring": {"value": 126, "label": "今日目标"}, "list": ["晨跑 5 公里", "读书 30 分钟", "写 500 字"], "notifications": [{"title": "订单已发货", "note": "刚刚"}, {"title": "有人评论了你", "note": "2 分钟前"}, {"title": "订单已发货", "note": "刚刚"}, {"title": "有人评论了你", "note": "2 分钟前"}], "balance": {"value": "12480", "unit": "元"}}, "callouts": [{"label": "每日目标"}, {"label": "清单打勾"}]};

export const OPTIONS = {"style": "lock", "approve": true, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
