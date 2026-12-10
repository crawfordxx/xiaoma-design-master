import { build as arch } from './arch/transition-card.mjs';

export const meta = {"zh": "子品牌混剪", "category": "转场章节", "beats": ["transition", "list"], "description": "照片板从一块弹成三块，硬切换底图，字标后缀弹出，胶囊卡升到收尾标题旁。", "id": "grid-hard-cut-montage", "nameEn": "Sub-brand Montage", "group": "transition-card", "duration": 5.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "一次小的时间测试", "word": "NEXT"};

export const OPTIONS = {"style": "smash"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
