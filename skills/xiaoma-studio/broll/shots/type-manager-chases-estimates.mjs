import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "追着更新跑", "category": "转场章节", "beats": ["transition", "list"], "description": "大词逐个砸入硬切背景，工具栏在字下搭起，三条状态回复落地。", "id": "type-manager-chases-estimates", "nameEn": "Chasing Updates", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "smash"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
