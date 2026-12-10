import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "筛选收窄表格", "category": "产品UI", "beats": ["product-ui", "steps"], "description": "光标点一下筛选，结果数下降，留下的行保持点亮。", "id": "saas-filter-table-tour", "nameEn": "Filter Click Table Narrow", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "studio.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["抖音", "460", "通过"], ["B 站", "453", "通过"], ["小红书", "446", "待复"], ["公众号", "439", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
