import { build as arch } from './arch/timeline.mjs';

export const meta = {"zh": "档案抠像视差", "category": "口播叠加", "beats": ["timeline", "presenter"], "description": "讲者的灰度抠像从档案墙浮起，旁边立着巨大的年份，讲来历。", "id": "archival-cutout-parallax", "nameEn": "Archival Cutout Parallax", "group": "timeline", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "节奏", "milestones": [{"time": "Q1", "title": "内测", "note": "100 家"}, {"time": "Q2", "title": "公测", "note": "2,000 家"}, {"time": "Q3", "title": "商业版", "note": "付费上线"}, {"time": "Q4", "title": "生态", "note": "插件市场"}], "footnote": "示例"};

export const OPTIONS = {"style": "track", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
