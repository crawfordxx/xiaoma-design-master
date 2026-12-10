import { build as arch } from './arch/ui-phone.mjs';

export const meta = {"zh": "短信转线索卡", "category": "口播叠加", "beats": ["process", "evidence"], "description": "短信里关键词亮起并落成线索卡字段，旁边带人像窗。", "id": "phone-sms-live-extract-pip", "nameEn": "Text to Lead Card", "group": "ui-phone", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"app": "清单", "screen": {"ring": {"value": 147, "label": "今日目标"}, "list": ["晨跑 5 公里", "读书 30 分钟", "写 500 字"], "notifications": [{"title": "订单已发货", "note": "刚刚"}, {"title": "有人评论了你", "note": "2 分钟前"}], "balance": {"value": "12480", "unit": "元"}}, "callouts": [{"label": "每日目标"}, {"label": "清单打勾"}]};

export const OPTIONS = {"style": "app", "approve": false, "presenter": "circle"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
