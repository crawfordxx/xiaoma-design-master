import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "随处起手", "category": "产品UI", "beats": ["concept", "product-ui"], "description": "镜头掠过终端、群聊和浏览器，三处任务汇到同一智能体。", "id": "ui-team-chat-browser", "nameEn": "Start From Anywhere", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "chat": [{"from": "我", "text": "把昨天的错误率拉一下"}, {"from": "助手", "text": "昨天错误率 0.02%，无新增告警"}]};

export const OPTIONS = {"content": "chat", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
