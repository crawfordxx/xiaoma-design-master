import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "订单提醒堆叠", "category": "发布片场景", "beats": ["number", "takeaway"], "description": "手机锁屏上订单提醒越堆越高，销售总额一路上涨，最后收成带按钮的结尾卡。", "id": "cta-order-notifications-stack", "nameEn": "Order Alerts", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "stack", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
