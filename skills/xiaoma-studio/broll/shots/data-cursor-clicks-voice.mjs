import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "工作台智能体", "category": "图表数据", "beats": ["product-ui", "process"], "description": "光标点中字标缩进应用，提示词自动输入，三个大词闪现，计划上爬。", "id": "data-cursor-clicks-voice", "nameEn": "Studio Agent", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 160}, {"label": "B 站", "value": 150}, {"label": "小红书", "value": 140}, {"label": "公众号", "value": 130}, {"label": "视频号", "value": 120}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
