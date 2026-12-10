import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "瑞士海报章节", "category": "转场章节", "beats": ["chapter", "list"], "description": "瑞士风字体海报合拢，甩到巨大章节数字，字母翻成环形要点与勾选卡。", "id": "ui-multiplayer-poster-assembles", "nameEn": "Swiss Poster Type", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "第四章", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "pill"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
