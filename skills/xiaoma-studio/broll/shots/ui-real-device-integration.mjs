import { build as arch } from './arch/ui-phone.mjs';

export const meta = {"zh": "手机应用枢纽", "category": "产品UI", "beats": ["product-ui", "number"], "description": "手机翻到正面、营收数字滚动，随后退回画面中心，六枚工具图标逐个连线接上。", "id": "ui-real-device-integration", "nameEn": "Phone App Hub", "group": "ui-phone", "duration": 7, "needsPresenter": false};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"app": "清单", "screen": {"ring": {"value": 101, "label": "今日目标"}, "list": ["晨跑 5 公里", "读书 30 分钟", "写 500 字"], "notifications": [{"title": "订单已发货", "note": "刚刚"}, {"title": "有人评论了你", "note": "2 分钟前"}], "balance": {"value": "12480", "unit": "元"}}, "callouts": [{"label": "每日目标"}, {"label": "清单打勾"}]};

export const OPTIONS = {"style": "app", "approve": false, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
