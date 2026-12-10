import { build as arch } from './arch/ui-phone.mjs';

export const meta = {"zh": "三步流程接手机", "category": "产品UI", "beats": ["steps", "product-ui"], "description": "三个流程节点依次点亮，结果交接到手机屏幕上显示。", "id": "nodeflow-mobile-sync", "nameEn": "Agent Flow to Phone", "group": "ui-phone", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"app": "清单", "screen": {"ring": {"value": 88, "label": "今日目标"}, "list": ["晨跑 5 公里", "读书 30 分钟", "写 500 字"], "notifications": [{"title": "订单已发货", "note": "刚刚"}, {"title": "有人评论了你", "note": "2 分钟前"}], "balance": {"value": "12480", "unit": "元"}}, "callouts": [{"label": "每日目标"}, {"label": "清单打勾"}]};

export const OPTIONS = {"style": "app", "approve": false, "presenter": "phone"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
