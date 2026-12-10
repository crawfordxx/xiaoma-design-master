import { build as arch } from './arch/quote-card.mjs';

export const meta = {"zh": "金引号牌分屏", "category": "口播叠加", "beats": ["quote", "presenter"], "description": "一侧口播人像，另一侧是带金色引号的装框引语牌。", "id": "dark-goldquote-plaque-split", "nameEn": "Gold Quote Plaque Split", "group": "quote-card", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "大家怎么说", "quotes": [{"text": "延迟每少 100 毫秒，转化就多一分。", "by": "用户 A", "stars": 5}, {"text": "字幕比我想的重要，照做之后完播涨了一截。", "by": "用户 B", "stars": 4}, {"text": "每句配一个镜头，观众真的不划走了。", "by": "用户 C", "stars": 5}], "stamp": "真实反馈", "highlight": 0};

export const OPTIONS = {"style": "plaque", "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
