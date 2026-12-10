import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "快捷键聚光", "category": "动态文字", "beats": ["product-ui", "steps"], "description": "键帽按下，聚光灯落到它作用的控件上，随后成品替换整个界面。", "id": "spotlight-shortcut-target", "nameEn": "Keyboard Shortcut Spotlight", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "kpis": [{"label": "本月更新", "value": "149", "unit": "条"}, {"label": "完播率", "value": "42", "unit": "%"}, {"label": "互动率", "value": "28", "unit": "%"}, {"label": "转粉率", "value": "16", "unit": "%"}]};

export const OPTIONS = {"content": "dashboard", "callouts": true, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
