import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "提示词生成表格", "category": "产品UI", "beats": ["product-ui", "process"], "description": "打出的提示词让表格逐行填满，最后高亮合计数。", "id": "prompt-bar-sheet-generation", "nameEn": "Prompt Bar Builds a Sheet", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "studio.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["抖音", "413", "通过"], ["B 站", "406", "通过"], ["小红书", "496", "待复"], ["公众号", "489", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
