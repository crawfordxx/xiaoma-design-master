import { build as arch } from './arch/donut.mjs';

export const meta = {"zh": "华夫格占比填充", "category": "图表数据", "beats": ["chart", "number"], "description": "两百格华夫格逐段填色，各占比数字同步跳升。", "id": "waffle-grid-cost-breakdown", "nameEn": "Waffle Grid Share Fill", "group": "donut", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "占比", "value": 145, "label": "核心占比", "note": "示例数据", "segments": [{"label": "响应", "value": 42}, {"label": "吞吐", "value": 24}, {"label": "错误率", "value": 18}, {"label": "延迟", "value": 16}], "axes": [{"label": "速度", "value": 82}, {"label": "质量", "value": 64}, {"label": "成本", "value": 45}, {"label": "口碑", "value": 71}, {"label": "覆盖", "value": 58}]};

export const OPTIONS = {"style": "waffle", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
