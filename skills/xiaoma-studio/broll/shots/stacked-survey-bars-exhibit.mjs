import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "调研堆叠条", "category": "图表数据", "beats": ["chart", "evidence"], "description": "报告里的堆叠条形图，荧光笔划过标题，关键那一段亮起。", "id": "stacked-survey-bars-exhibit", "nameEn": "Highlighted Survey Exhibit", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "values": [145, 105]}, {"label": "B 站", "values": [135, 95]}, {"label": "小红书", "values": [125, 85]}, {"label": "公众号", "values": [115, 75]}, {"label": "视频号", "values": [105, 65]}], "series": ["本期", "上期"]};

export const OPTIONS = {"mode": "stacked", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
