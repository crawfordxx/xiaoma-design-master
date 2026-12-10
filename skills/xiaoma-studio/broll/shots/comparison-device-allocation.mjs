import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "双机分工连线", "category": "图表数据", "beats": ["contrast", "concept"], "description": "两台设备各领角色，虚线连出共享项，用于分工说明。", "id": "comparison-device-allocation", "nameEn": "Device Role Link", "group": "line-chart", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "本期", "values": [20, 31, 42, 53, 64, 75]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
