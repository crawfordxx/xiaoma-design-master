import { build as arch } from './arch/donut.mjs';

export const meta = {"zh": "雷达弱点揭示", "category": "图表数据", "beats": ["chart", "ranking"], "description": "雷达图从中心长出，各角分数弹出，最弱轴被点出。", "id": "comparison-radar-reveal", "nameEn": "Radar Weak Spot Reveal", "group": "donut", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "占比", "value": 69, "label": "核心占比", "note": "示例数据", "segments": [{"label": "获客", "value": 42}, {"label": "转化", "value": 24}, {"label": "复购", "value": 18}, {"label": "口碑", "value": 16}], "axes": [{"label": "速度", "value": 82}, {"label": "质量", "value": 64}, {"label": "成本", "value": 45}, {"label": "口碑", "value": 71}, {"label": "覆盖", "value": 58}]};

export const OPTIONS = {"style": "radar", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
