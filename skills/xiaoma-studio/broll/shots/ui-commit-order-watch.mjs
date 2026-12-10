import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "滑动下单确认", "category": "产品UI", "beats": ["product-ui", "process"], "description": "光标拖滑块下单，圆钮飞入订单卡，圆环计到满格变成对勾。", "id": "ui-commit-order-watch", "nameEn": "Slide to Confirm", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["响应", "470", "通过"], ["吞吐", "463", "通过"], ["错误率", "456", "待复"], ["延迟", "449", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
