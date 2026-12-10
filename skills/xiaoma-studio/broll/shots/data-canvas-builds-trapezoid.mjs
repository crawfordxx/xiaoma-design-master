import { build as arch } from './arch/donut.mjs';

export const meta = {"zh": "钢笔工具画标", "category": "图表数据", "beats": ["product-ui", "process"], "description": "画布上钢笔落四锚点，拉出镜形再旋转成花环，拉远成标志。", "id": "data-canvas-builds-trapezoid", "nameEn": "Pen Tool Logo", "group": "donut", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "占比", "value": 81, "label": "核心占比", "note": "示例数据", "segments": [{"label": "抖音", "value": 42}, {"label": "B 站", "value": 24}, {"label": "小红书", "value": 18}, {"label": "公众号", "value": 16}], "axes": [{"label": "速度", "value": 82}, {"label": "质量", "value": 64}, {"label": "成本", "value": 45}, {"label": "口碑", "value": 71}, {"label": "覆盖", "value": 58}]};

export const OPTIONS = {"style": "ring", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
