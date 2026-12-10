import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "自动派单维修", "category": "图表数据", "beats": ["process", "ranking"], "description": "故障警报变成自动填写的维修单，地图拉远给附近门店排序并推进最优报价。", "id": "data-repair-order-auto", "nameEn": "Auto-Routed Repair", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 189}, {"label": "B 站", "value": 179}, {"label": "小红书", "value": 169}, {"label": "公众号", "value": 159}, {"label": "视频号", "value": 52}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
