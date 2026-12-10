import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "像素擦除开场", "category": "转场章节", "beats": ["transition", "takeaway"], "description": "虚化照片上一行字扫入，阶梯像素擦开露出浅网格，括号短语逐词长成。", "id": "ui-dreamy-intro-line", "nameEn": "Pixel Wipe Intro", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "pixel"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
