import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "手机侧勾选清单", "category": "图解步骤证据", "beats": ["steps", "evidence"], "description": "手机画面旁的清单逐项打勾，节奏对齐演示。", "id": "cards-action-checklist", "nameEn": "Phone Screen Checklist", "group": "list-reveal", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "接入 SDK", "note": "三行代码", "status": "是"}, {"label": "配置密钥", "note": "两种鉴权"}, {"label": "灰度发布", "note": "5% 流量", "status": "否"}, {"label": "全量上线", "note": "观察一周"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "checklist", "presenter": "none", "numbered": true, "stamps": false};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
