import { build as arch } from './arch/ui-phone.mjs';

export const meta = {"zh": "白钮跳专注条", "category": "产品UI", "beats": ["product-ui", "number"], "description": "开关的白钮跳上竖滑条把专注时长数上去，再弹下通知堆逐条划走。", "id": "ui-knob-slider-bounce", "nameEn": "Focus Knob", "group": "ui-phone", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"app": "清单", "screen": {"ring": {"value": 159, "label": "今日目标"}, "list": ["晨跑 5 公里", "读书 30 分钟", "写 500 字"], "notifications": [{"title": "订单已发货", "note": "刚刚"}, {"title": "有人评论了你", "note": "2 分钟前"}, {"title": "订单已发货", "note": "刚刚"}, {"title": "有人评论了你", "note": "2 分钟前"}], "balance": {"value": "12480", "unit": "元"}}, "callouts": [{"label": "每日目标"}, {"label": "清单打勾"}]};

export const OPTIONS = {"style": "lock", "approve": false, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
