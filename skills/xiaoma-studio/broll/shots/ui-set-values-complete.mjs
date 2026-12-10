import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "限价下单演示", "category": "产品UI", "beats": ["product-ui", "number"], "description": "订单票里敲入限价，滑杆调数量、总额同步上涨，最后下单并弹出确认。", "id": "ui-set-values-complete", "nameEn": "Limit Order", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["响应", "456", "通过"], ["吞吐", "449", "通过"], ["错误率", "442", "待复"], ["延迟", "435", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
