import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "描边跑光章", "category": "转场章节", "beats": ["chapter", "transition"], "description": "带边框的章节标题，一道亮光沿边框绕行一周。", "id": "chapter-border-orbit", "nameEn": "Chapter Border Orbit", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "第三章", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "orbit"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
