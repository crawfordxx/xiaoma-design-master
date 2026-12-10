import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "口播旁聊天应答", "category": "口播叠加", "beats": ["presenter", "process"], "description": "便笺页与口播小窗夹着一段对话：提问、输入停顿、给出答案。", "id": "pip-chat-response", "nameEn": "Chat Response Presenter", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "chat": [{"from": "我", "text": "把昨天的错误率拉一下"}, {"from": "助手", "text": "昨天错误率 0.02%，无新增告警"}]};

export const OPTIONS = {"content": "chat", "presenter": "circle"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
