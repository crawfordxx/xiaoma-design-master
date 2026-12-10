import { build as arch } from './arch/donut.mjs';

export const meta = {"zh": "一搜三屏", "category": "图表数据", "beats": ["contrast", "list"], "description": "一条搜索词扇形展开成三块结果屏，比较答案分布。", "id": "comparison-query-screens", "nameEn": "One Query Multiple Screens", "group": "donut", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "占比", "value": 100, "label": "核心占比", "note": "示例数据", "segments": [{"label": "响应", "value": 42}, {"label": "吞吐", "value": 24}, {"label": "错误率", "value": 18}, {"label": "延迟", "value": 16}], "axes": [{"label": "速度", "value": 82}, {"label": "质量", "value": 64}, {"label": "成本", "value": 45}, {"label": "口碑", "value": 71}, {"label": "覆盖", "value": 58}]};

export const OPTIONS = {"style": "segments", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
