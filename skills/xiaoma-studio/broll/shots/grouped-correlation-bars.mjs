import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "分组因素条形图", "category": "图表数据", "beats": ["chart", "ranking"], "description": "每个因素三组横条并排长出，最后领先的那个因素保持高亮。", "id": "grouped-correlation-bars", "nameEn": "Grouped Factor Bars", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "values": [209, 179]}, {"label": "B 站", "values": [199, 169]}, {"label": "小红书", "values": [92, 62]}, {"label": "公众号", "values": [82, 52]}, {"label": "视频号", "values": [72, 42]}], "series": ["本期", "上期"]};

export const OPTIONS = {"mode": "grouped", "orientation": "h", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
