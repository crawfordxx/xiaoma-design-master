import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "一键应答卡组", "category": "产品UI", "beats": ["product-ui", "list"], "description": "一摞助手卡逐键应答：数字键选项，K 切下一个，空格回车发送。", "id": "ui-keystroke-card-responder", "nameEn": "One-Key Answers", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "chat": [{"from": "我", "text": "帮我把上周的营收拉出来"}, {"from": "助手", "text": "上周营收 128 万，环比 +18%"}]};

export const OPTIONS = {"content": "chat", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
