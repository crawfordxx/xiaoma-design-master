import { build as arch } from './arch/steps-flow.mjs';

export const meta = {"zh": "雷达锁定代码流", "category": "图解步骤证据", "beats": ["concept", "evidence"], "description": "雷达扫过流动的代码块，锁定其中一个目标。", "id": "codestream-radar-hud-3d", "nameEn": "Code Stream Radar Lock", "group": "steps-flow", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "四步走", "steps": [{"title": "拆解岗位", "note": "明确 3–5 项核心能力", "icon": "search"}, {"title": "匹配合适的人", "note": "按能力而非资历", "icon": "users"}, {"title": "小步试点", "note": "两周一个周期", "icon": "zap"}, {"title": "复盘再放大", "note": "只放大有效的", "icon": "trendingUp"}], "footnote": "示例"};

export const OPTIONS = {"style": "nodes", "orientation": "h", "current": 2, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
