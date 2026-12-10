import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "巨幅回撤曲线", "category": "图表数据", "beats": ["chart", "number"], "description": "两条价格线从高点坠落，旁边巨大回撤数字往上跳。", "id": "stock-plunge-giant-drawdown", "nameEn": "Giant Drawdown Line Chart", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "回撤", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [90, 82, 60, 45, 30, 22]}], "stat": {"label": "回撤", "value": 76, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "drawdown", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
