import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "模式切换方案单", "category": "图表数据", "beats": ["number", "chart"], "description": "模式选择器滑到专家档，更优方案落进表格，省下的金额一路滚动上涨。", "id": "mode-tabs-calculation-sheet", "nameEn": "Mode Switch Plan Sheet", "group": "table-highlight", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["抖音", "141", "201", "261"], ["B 站", "210", "270", "330"], ["小红书", "279", "339", "399"], ["公众号", "348", "408", "468"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
