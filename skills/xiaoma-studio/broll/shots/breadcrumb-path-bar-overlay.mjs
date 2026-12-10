import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "路径条打字", "category": "产品UI", "beats": ["steps", "product-ui"], "description": "粗体条逐字打出菜单路径，上方应用窗里对应步骤依次点亮。", "id": "breadcrumb-path-bar-overlay", "nameEn": "Typed Path Bar Over App", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "typed": "统计本周营收"};

export const OPTIONS = {"content": "omnibox", "cursor": true, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
