import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "标题动词连换", "category": "动态文字", "beats": ["concept", "list"], "description": "标题逐词成形并重新居中，下划线动词挤压后硬切两次，抬升露出副行与集成。", "id": "type-headline-builds-word", "nameEn": "Verb Swap", "group": "type-card", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "观众不是看完了才点赞，是看懂了才点赞。", "sub": "看懂", "term": "完播率", "definition": "看完的人占开头的人的比例", "quote": "观众不是看完了才点赞，是看懂了才点赞。", "by": "示例 · 2025", "before": "标题写长一点。", "after": "前三个字就要有钩子。"};

export const OPTIONS = {"style": "marker", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
