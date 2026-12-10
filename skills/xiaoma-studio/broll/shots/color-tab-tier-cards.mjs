import { build as arch } from './arch/timeline.mjs';

export const meta = {"zh": "彩标档位叠卡", "category": "图解步骤证据", "beats": ["list", "ranking"], "description": "三张带彩色标签的卡片叠放，推荐档位前浮并打勾。", "id": "color-tab-tier-cards", "nameEn": "Color Tab Tier Stack", "group": "timeline", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "节奏", "milestones": [{"time": "1月", "title": "方向确定", "note": "立项"}, {"time": "2月", "title": "首版上线", "note": "MVP"}, {"time": "3月", "title": "用户破千", "note": "首条曲线"}, {"time": "4月", "title": "流程跑通", "note": "周期减半"}, {"time": "5月", "title": "稳定更新", "note": "每周一更"}], "footnote": "示例"};

export const OPTIONS = {"style": "roadmap", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
