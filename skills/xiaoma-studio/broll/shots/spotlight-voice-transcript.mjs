import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "语音转写落框", "category": "动态文字", "beats": ["product-ui", "process"], "description": "压暗的界面上实时转写逐字铺开，随后整段浮起落进输入框。", "id": "spotlight-voice-transcript", "nameEn": "Voice Transcript Handoff", "group": "type-card", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "快不等于清楚", "sub": "一次小的时间测试", "term": "完播率", "definition": "看完的人占开头的人的比例", "quote": "观众不是看完了才点赞，是看懂了才点赞。", "by": "示例 · 2025", "before": "标题写长一点。", "after": "前三个字就要有钩子。"};

export const OPTIONS = {"style": "typed", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
