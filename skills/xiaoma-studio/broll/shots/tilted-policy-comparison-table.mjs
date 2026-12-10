import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "斜置三栏表", "category": "图表数据", "beats": ["contrast", "chart"], "description": "三栏表格以3D斜角甩入，高亮带落到某一行。", "id": "tilted-policy-comparison-table", "nameEn": "Tilted Three Column Table", "group": "table-highlight", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["抖音", "163", "223", "283"], ["B 站", "232", "292", "352"], ["小红书", "301", "361", "421"], ["公众号", "370", "430", "490"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
