import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "斜表数字浮卡", "category": "图表数据", "beats": ["number", "chart"], "description": "倾斜的财务表高亮一行，一张浮卡跳出它的数字。", "id": "financial-table-floating-kpi", "nameEn": "Tilted Table KPI Lift", "group": "table-highlight", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["响应", "167", "227", "287"], ["吞吐", "236", "296", "356"], ["错误率", "305", "365", "425"], ["延迟", "374", "434", "494"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
