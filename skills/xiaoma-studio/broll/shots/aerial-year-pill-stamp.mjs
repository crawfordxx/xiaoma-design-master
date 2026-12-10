import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "年份胶囊标尺", "category": "转场章节", "beats": ["timeline", "chapter"], "description": "黑色胶囊里的年份数字跳升，叠在全屏画面和时代刻度尺上。", "id": "aerial-year-pill-stamp", "nameEn": "FreeYear Pill Era Ruler", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "5", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "year"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
