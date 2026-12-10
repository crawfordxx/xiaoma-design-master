import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "浏览器章节碎块", "category": "转场章节", "beats": ["chapter", "transition"], "description": "章节标题在浏览器窗内变清晰，再碎成方块露出后面的口播人像。", "id": "chapter-browser-reveal", "nameEn": "Browser Chapter Tile Reveal", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "第三章", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "pill"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
