import { build as arch } from './arch/steps-flow.mjs';

export const meta = {"zh": "人后巨字步骤", "category": "口播叠加", "beats": ["takeaway", "steps"], "description": "巨型文字从讲者抠像身后升起，两块步骤贴片落位。", "id": "behind-speaker-type-step-icons", "nameEn": "Giant Type Behind Speaker", "group": "steps-flow", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "四步走", "steps": [{"title": "拆解岗位", "note": "明确 3–5 项核心能力", "icon": "search"}, {"title": "匹配合适的人", "note": "按能力而非资历", "icon": "users"}, {"title": "小步试点", "note": "两周一个周期", "icon": "zap"}, {"title": "复盘再放大", "note": "只放大有效的", "icon": "trendingUp"}], "footnote": "示例"};

export const OPTIONS = {"style": "nodes", "presenter": "rounded", "current": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
