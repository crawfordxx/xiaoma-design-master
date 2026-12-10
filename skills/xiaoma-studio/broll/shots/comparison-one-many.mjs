import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "以一敌多", "category": "图表数据", "beats": ["contrast", "concept"], "description": "单个大块缩入位，旁边排满小格，凸显少而精。", "id": "comparison-one-many", "nameEn": "One Versus Many", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 178}, {"label": "B 站", "value": 168}, {"label": "小红书", "value": 158}, {"label": "公众号", "value": 148}, {"label": "视频号", "value": 138}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
