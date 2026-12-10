import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "百分比惊呆小人", "category": "图表数据", "beats": ["number", "chart"], "description": "巨大百分比滚动上涨，条形仪表随之填满，旁边小人一脸困惑，适合反差数据。", "id": "hero-percent-bar-stickman", "nameEn": "Percent Meter with Puzzled Figure", "group": "table-highlight", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["抖音", "168", "228", "288"], ["B 站", "237", "297", "357"], ["小红书", "306", "366", "426"], ["公众号", "375", "435", "495"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
