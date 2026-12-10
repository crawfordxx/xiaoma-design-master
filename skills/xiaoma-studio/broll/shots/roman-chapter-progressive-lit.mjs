import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "罗马数字章节点亮", "category": "转场章节", "beats": ["chapter", "transition"], "description": "罗马数字与标题行在图标块旁逐行点亮，开启新章节。", "id": "roman-chapter-progressive-lit", "nameEn": "Roman Chapter Light-Up", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "5", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "roman"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
