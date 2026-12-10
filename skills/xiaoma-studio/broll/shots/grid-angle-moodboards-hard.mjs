import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "情绪板硬切", "category": "转场章节", "beats": ["transition", "list"], "description": "三块照片情绪板硬切互切，卡片各自漂移，最后所有参考图吸附成一块整齐的板。", "id": "grid-angle-moodboards-hard", "nameEn": "Moodboard Snap", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "smash"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
