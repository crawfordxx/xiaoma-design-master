import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "打字标题开屏", "category": "转场章节", "beats": ["transition", "product-ui"], "description": "打字标题从中间裂开，缩略图弹出长成视频帖并获赞。", "id": "reveal-headline-generated-image", "nameEn": "Typed Scene", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "wipe"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
