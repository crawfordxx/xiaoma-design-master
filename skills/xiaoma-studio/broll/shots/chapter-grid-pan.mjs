import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "章节网格平移", "category": "转场章节", "beats": ["chapter", "transition"], "description": "镜头滑过一墙章节方块，停在下一章上，标题随之显影。", "id": "chapter-grid-pan", "nameEn": "Chapter Grid Pan", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "5", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "grid"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
