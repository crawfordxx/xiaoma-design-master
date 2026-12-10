import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "声呐脉冲", "category": "转场章节", "beats": ["transition", "takeaway"], "description": "光球发出声呐环后收成一点，光缝擦入品牌名和标语，再搭起行动语。", "id": "cta-sonar-slit-lockup", "nameEn": "Sonar Pulse", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "wipe"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
