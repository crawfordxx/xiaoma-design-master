import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "预测行高亮表", "category": "图表数据", "beats": ["list", "number"], "description": "年度行依次落入表格，末年点亮，标注框把增幅数上去。", "id": "multi-year-forecast-table", "nameEn": "Highlighted Forecast Row", "group": "table-highlight", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["响应", "187", "247", "307"], ["吞吐", "256", "316", "376"], ["错误率", "325", "385", "445"], ["延迟", "394", "454", "514"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
