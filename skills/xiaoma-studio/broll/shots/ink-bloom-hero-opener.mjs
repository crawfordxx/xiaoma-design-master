import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "墨晕开篇", "category": "转场章节", "beats": ["chapter", "transition"], "description": "一滴墨晕成柔和的水彩云团，托出一句短语作章节开场。", "id": "ink-bloom-hero-opener", "nameEn": "Ink Bloom Title Opener", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "第三章", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "pill"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
