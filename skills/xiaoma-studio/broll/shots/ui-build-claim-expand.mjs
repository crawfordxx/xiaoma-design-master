import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "方块马赛克", "category": "转场章节", "beats": ["transition", "number"], "description": "宣言逐词成句，方块裂变铺满，镜头推拉后收成大数字加进度条。", "id": "ui-build-claim-expand", "nameEn": "Square Mosaic", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "tiles"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
