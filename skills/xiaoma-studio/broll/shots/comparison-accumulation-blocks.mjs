import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "先发优势积木格", "category": "图表数据", "beats": ["contrast", "number", "chart"], "description": "两列在同一网格堆周块，迟到者的空周被框出计数。", "id": "comparison-accumulation-blocks", "nameEn": "Head Start Block Grid", "group": "table-highlight", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["抖音", "201", "261", "321"], ["B 站", "270", "330", "390"], ["小红书", "242", "302", "362"], ["公众号", "311", "371", "431"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
