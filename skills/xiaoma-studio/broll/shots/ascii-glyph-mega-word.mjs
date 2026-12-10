import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "字符拼大词", "category": "转场章节", "beats": ["transition", "takeaway"], "description": "一个巨大的词由乱码字符拼合而成并锁定位，用于转折或点题。", "id": "ascii-glyph-mega-word", "nameEn": "ASCII Mega Word", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "ascii"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
