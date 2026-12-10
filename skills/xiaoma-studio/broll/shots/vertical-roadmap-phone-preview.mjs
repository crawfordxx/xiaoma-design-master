import { build as arch } from './arch/timeline.mjs';

export const meta = {"zh": "路线图连手机", "category": "图解步骤证据", "beats": ["timeline", "steps"], "description": "进度线沿三步依次填满，旁边手机弹出连接请求，被点一下接通。", "id": "vertical-roadmap-phone-preview", "nameEn": "Roadmap and Phone Preview", "group": "timeline", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "节奏", "milestones": [{"time": "1月", "title": "方向确定", "note": "立项"}, {"time": "2月", "title": "首版上线", "note": "MVP"}, {"time": "3月", "title": "用户破千", "note": "首条曲线"}, {"time": "4月", "title": "流程跑通", "note": "周期减半"}, {"time": "5月", "title": "稳定更新", "note": "每周一更"}], "footnote": "示例"};

export const OPTIONS = {"style": "roadmap", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
