import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "起跑线擦除", "category": "转场章节", "beats": ["transition", "takeaway"], "description": "手绘起跑线被硬边逐层裁走，字标逐字上墨，青蛙跳出照片卡变成 i 上的点。", "id": "ui-start-line-wipes", "nameEn": "Start Line Wipe", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "第二章", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "pill"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
