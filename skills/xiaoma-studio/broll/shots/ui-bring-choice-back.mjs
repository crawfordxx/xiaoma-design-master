import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "音色拾取器", "category": "产品UI", "beats": ["product-ui", "process"], "description": "选中的音色卡折成圆球飞进脚本文本框，点生成后变成可播放的配音条。", "id": "ui-bring-choice-back", "nameEn": "Voice Picker", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "kpis": [{"label": "本月更新", "value": "149", "unit": "条"}, {"label": "完播率", "value": "42", "unit": "%"}, {"label": "互动率", "value": "28", "unit": "%"}, {"label": "转粉率", "value": "16", "unit": "%"}]};

export const OPTIONS = {"content": "dashboard", "cursor": true, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
