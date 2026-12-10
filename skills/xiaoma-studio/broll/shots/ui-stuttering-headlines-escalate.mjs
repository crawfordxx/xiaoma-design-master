import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "标题闪切三连", "category": "转场章节", "beats": ["list", "transition"], "description": "三条短标题闪切叠影进出，按钮滑入被点，色块擦除落到品牌标。", "id": "ui-stuttering-headlines-escalate", "nameEn": "Stutter Headlines", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "wipe"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
