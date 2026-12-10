import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "多边形擦除转场", "category": "转场章节", "beats": ["transition", "contrast"], "description": "两片斜角平面把前幕扫成大字标题卡，再打开进入后一幕。", "id": "transition-polygon-wipe", "nameEn": "Polygon Scene Wipe", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "wipe"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
