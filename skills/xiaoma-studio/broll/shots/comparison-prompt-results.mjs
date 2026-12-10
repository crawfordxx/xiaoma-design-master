import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "双结果框选", "category": "图表数据", "beats": ["contrast", "list"], "description": "同一需求下两份结果并列，取景框圈中更优者。", "id": "comparison-prompt-results", "nameEn": "Prompted Result Inspection", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 199}, {"label": "B 站", "value": 189}, {"label": "小红书", "value": 179}, {"label": "公众号", "value": 72}, {"label": "视频号", "value": 62}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
