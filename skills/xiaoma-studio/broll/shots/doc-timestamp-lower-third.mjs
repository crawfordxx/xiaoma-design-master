import { build as arch } from './arch/chapter-card.mjs';

export const meta = {"zh": "纪实日期字幕条", "category": "转场章节", "beats": ["chapter", "timeline"], "description": "全屏纪实画面左下角，依次叠出日期、地点和两行短说明。", "id": "doc-timestamp-lower-third", "nameEn": "Documentary Date Lower Third", "group": "chapter-card", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"chapter": "5", "title": "快不等于清楚", "subtitle": "一次小的时间测试"};

export const OPTIONS = {"style": "year"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
