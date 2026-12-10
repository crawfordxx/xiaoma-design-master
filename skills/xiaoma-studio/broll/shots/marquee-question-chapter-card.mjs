import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "灯牌悬念提问", "category": "转场章节", "beats": ["chapter", "concept"], "description": "灯泡字牌框住一个大问题并高亮关键词，用悬念开启章节。", "id": "marquee-question-chapter-card", "nameEn": "Marquee Question Chapter Card", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "第四章", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "question"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
