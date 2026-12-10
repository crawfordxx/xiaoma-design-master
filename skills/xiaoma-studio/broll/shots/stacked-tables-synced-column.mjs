import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "双表同步高亮", "category": "图表数据", "beats": ["contrast", "timeline"], "description": "两张上下叠放的表共用一条高亮带，同时滑到相同年份。", "id": "stacked-tables-synced-column", "nameEn": "Synced Column Twin Tables", "group": "table-highlight", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["抖音", "196", "256", "316"], ["B 站", "265", "325", "385"], ["小红书", "334", "394", "454"], ["公众号", "306", "366", "426"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
