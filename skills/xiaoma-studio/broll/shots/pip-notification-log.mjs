import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "通知转步骤日志", "category": "口播叠加", "beats": ["presenter", "steps"], "description": "手机提醒滑开，动态日志逐条打钩，适合讲幕后自动化。", "id": "pip-notification-log", "nameEn": "Notification to Log", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 204}, {"label": "转化", "value": 194}, {"label": "复购", "value": 87}, {"label": "口碑", "value": 77}, {"label": "效率", "value": 67}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "phone"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
