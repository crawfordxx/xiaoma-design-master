import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "硬切混剪", "category": "转场章节", "beats": ["transition", "concept"], "description": "问题逐词升到画框混剪上方，硬切十五个镜头并实时计数，结尾落在带识别框的雕像上。", "id": "grid-what-will-you", "nameEn": "Hard-Cut Montage", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "smash"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
