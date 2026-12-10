import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "像素幕布标语", "category": "转场章节", "beats": ["takeaway", "transition"], "description": "两翼发光像素向上升起围住一句标语，用作收尾。", "id": "neon-curtain-kinetic-tagline", "nameEn": "Pixel Curtain Tagline", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "pixel"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
