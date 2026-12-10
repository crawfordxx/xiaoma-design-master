import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "网址到方案", "category": "产品UI", "beats": ["product-ui", "steps", "number"], "description": "输入栏敲入网址，按下分析，三张结果卡计数后表头报完成。", "id": "ui-url-typed-input", "nameEn": "URL to Plan", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "typed": "统计本周营收"};

export const OPTIONS = {"content": "omnibox", "cursor": true, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
