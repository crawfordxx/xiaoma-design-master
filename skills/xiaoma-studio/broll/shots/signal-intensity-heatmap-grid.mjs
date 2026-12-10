import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "信号热力格", "category": "图表数据", "beats": ["chart", "takeaway"], "description": "按深浅着色的评分格子铺满屏，最强一行点亮并落一句结论。", "id": "signal-intensity-heatmap-grid", "nameEn": "Signal Strength Heatmap", "group": "table-highlight", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["获客", "152", "212", "272"], ["转化", "221", "281", "341"], ["复购", "290", "350", "410"], ["口碑", "359", "419", "479"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
