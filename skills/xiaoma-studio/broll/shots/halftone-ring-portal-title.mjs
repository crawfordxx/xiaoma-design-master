import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "网点光环标题", "category": "转场章节", "beats": ["chapter", "transition"], "description": "半调网点组成的圆环绕着居中标题顺时针亮起。", "id": "halftone-ring-portal-title", "nameEn": "Halftone Ring Portal Title", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "wipe"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
