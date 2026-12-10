import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "点长成设计稿", "category": "产品UI", "beats": ["product-ui", "process"], "description": "小点沿打字线走，涨成圆盘，变线框、圆环和刻度盘，最后折回标志。", "id": "ui-blueprint-flash-authored", "nameEn": "Dot to Design", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "typed": "统计本周营收"};

export const OPTIONS = {"content": "omnibox", "cursor": true, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
