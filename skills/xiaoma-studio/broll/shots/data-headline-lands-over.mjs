import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "三人协同编辑", "category": "图表数据", "beats": ["chart", "process"], "description": "大标题落下，三个具名光标汇入，共同改动报表卡片与图表配色。", "id": "data-headline-lands-over", "nameEn": "Live Co-editing", "group": "table-highlight", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["响应", "152", "212", "272"], ["吞吐", "221", "281", "341"], ["错误率", "290", "350", "410"], ["延迟", "359", "419", "479"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
