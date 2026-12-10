import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "销售总额翻数", "category": "图表数据", "beats": ["number", "chart"], "description": "钩子句弹起并高亮关键词，光爆亮出标志，看板搭起后镜头推进总额翻滚。", "id": "data-hook-line-asks", "nameEn": "Rolling Sales Total", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [29, 40, 51, 62, 73, 84]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
