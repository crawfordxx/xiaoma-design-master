import { build as arch } from './arch/table-highlight.mjs';

export const meta = {"zh": "表格胜格填色", "category": "图表数据", "beats": ["chart", "number"], "description": "简短参数表落定，胜出的那一格被颜色灌满、数字滚动上升。", "id": "dark-table-cell-highlight", "nameEn": "Winner Cell Solid Fill", "group": "table-highlight", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "指标明细", "header": ["指标", "Q1", "Q2", "Q3"], "rows": [["获客", "205", "265", "325"], ["转化", "274", "334", "394"], ["复购", "246", "306", "366"], ["口碑", "315", "375", "435"]], "footnote": "示例数据"};

export const OPTIONS = {"highlightRow": 1, "floatCard": {"value": 58, "unit": "万", "label": "关键行"}, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
