import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "胶囊设置流程", "category": "产品UI", "beats": ["steps", "process"], "description": "一笔画出胶囊，依次走过设置任务、密钥表单、点阵地图，收成对勾。", "id": "ui-capsule-menu-syncs", "nameEn": "Setup Capsule", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "kpis": [{"label": "P95 延迟", "value": "180", "unit": "ms"}, {"label": "QPS", "value": "1.2", "unit": "万"}, {"label": "可用性", "value": "99.99", "unit": "%"}, {"label": "成本下降", "value": "37", "unit": "%"}]};

export const OPTIONS = {"content": "dashboard", "cursor": true, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
