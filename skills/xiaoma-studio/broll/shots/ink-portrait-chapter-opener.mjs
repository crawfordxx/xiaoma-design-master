import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "水墨人像开章", "category": "口播叠加", "beats": ["chapter", "presenter"], "description": "大标题压在手绘天际线上，口播人像嵌在黑白拱形窗里开章。", "id": "ink-portrait-chapter-opener", "nameEn": "Ink Portrait Chapter Opener", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "第二章", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "pill"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
