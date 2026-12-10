import { build as arch } from './arch/quote-card.mjs';

export const meta = {"zh": "客照引语卡", "category": "图解步骤证据", "beats": ["quote", "evidence"], "description": "客户照片或片段配一句短评，高亮落到关键那行。", "id": "ugc-photo-quote-card", "nameEn": "Customer Photo Quote Card", "group": "quote-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "大家怎么说", "quotes": [{"text": "观众不是看完了才点赞，是看懂了才点赞。", "by": "用户 A", "stars": 5}, {"text": "字幕比我想的重要，照做之后完播涨了一截。", "by": "用户 B", "stars": 4}, {"text": "每句配一个镜头，观众真的不划走了。", "by": "用户 C", "stars": 5}], "stamp": "真实反馈", "highlight": 0};

export const OPTIONS = {"style": "plaque", "presenter": "none", "highlight": 0};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
