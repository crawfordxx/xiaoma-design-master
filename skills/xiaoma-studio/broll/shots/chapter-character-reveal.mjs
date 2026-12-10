import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "章节逐字显影", "category": "转场章节", "beats": ["chapter", "transition"], "description": "章节小标先弹出，标题再逐字显影，背后衬着淡章号。", "id": "chapter-character-reveal", "nameEn": "Chapter Character Reveal", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "第四章", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "pill"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
