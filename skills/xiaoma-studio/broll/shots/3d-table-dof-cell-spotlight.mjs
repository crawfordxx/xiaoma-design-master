import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "景深表格聚光", "category": "图表数据", "beats": ["number", "evidence"], "description": "倾斜表格推近，其余行虚化，一格被聚光框照亮。", "id": "3d-table-dof-cell-spotlight", "nameEn": "Depth Table Cell Spotlight", "group": "table-highlight", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["抖音", "191", "251", "311"], ["B 站", "260", "320", "380"], ["小红书", "329", "389", "449"], ["公众号", "301", "361", "421"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
