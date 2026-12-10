import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "权益双行卡", "category": "转场章节", "beats": ["transition", "list"], "description": "权益句逐词升起，面板擦入第二行后收成带两枚结果标的卡。", "id": "type-capital-back-business", "nameEn": "Money Back", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "wipe"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
