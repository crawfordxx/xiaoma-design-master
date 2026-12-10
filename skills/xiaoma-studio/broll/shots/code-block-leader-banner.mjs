import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "文档块引线批注", "category": "产品UI", "beats": ["evidence", "steps"], "description": "深色文档里框出一个代码块，引线连到横幅批注并标上提示序号。", "id": "code-block-leader-banner", "nameEn": "Doc Block Leader Callout", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "typed": "统计本周营收"};

export const OPTIONS = {"content": "omnibox", "cursor": true, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
