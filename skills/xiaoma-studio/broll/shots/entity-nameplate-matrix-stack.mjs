import { build as arch } from './arch/quote-card.mjs';

export const meta = {"zh": "名牌叠出实体墙", "category": "图解步骤证据", "beats": ["concept", "list"], "description": "模糊的人名墙前，关键实体以粗体名牌层层叠出。", "id": "entity-nameplate-matrix-stack", "nameEn": "Nameplates over an Entity Wall", "group": "quote-card", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "大家怎么说", "quotes": [{"text": "把一件事做完，比开三件事更有价值。", "by": "用户 A", "stars": 5}, {"text": "字幕比我想的重要，照做之后完播涨了一截。", "by": "用户 B", "stars": 4}, {"text": "每句配一个镜头，观众真的不划走了。", "by": "用户 C", "stars": 5}], "stamp": "真实反馈", "highlight": 0};

export const OPTIONS = {"style": "wall", "presenter": "rounded", "highlight": 0};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
