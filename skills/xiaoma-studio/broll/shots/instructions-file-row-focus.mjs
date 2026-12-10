import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "提示点亮文件夹", "category": "产品UI", "beats": ["product-ui", "process"], "description": "左侧一段提示词，点一下后文件窗里它新建的文件夹亮起。", "id": "instructions-file-row-focus", "nameEn": "Prompt to Folder Highlight", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "typed": "统计本周营收"};

export const OPTIONS = {"content": "omnibox", "cursor": true, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
