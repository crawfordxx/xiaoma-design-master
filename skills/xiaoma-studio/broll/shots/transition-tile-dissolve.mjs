import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "方块遮盖转场", "category": "转场章节", "beats": ["transition", "takeaway"], "description": "方块盖住口播人像显示一句短话，随后散开复原，用于段落之间。", "id": "transition-tile-dissolve", "nameEn": "Tile Scene Dissolve", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "tiles"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
