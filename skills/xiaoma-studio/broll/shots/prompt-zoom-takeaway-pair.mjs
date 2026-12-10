import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "发光提示词结论", "category": "动态文字", "beats": ["takeaway", "process"], "description": "发光提示框打出请求，随后一张粗体卡片落下给出结论。", "id": "prompt-zoom-takeaway-pair", "nameEn": "Glowing Prompt Takeaway", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "kpis": [{"label": "本月更新", "value": "149", "unit": "条"}, {"label": "完播率", "value": "42", "unit": "%"}, {"label": "互动率", "value": "28", "unit": "%"}, {"label": "转粉率", "value": "16", "unit": "%"}]};

export const OPTIONS = {"content": "dashboard", "callouts": true, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
