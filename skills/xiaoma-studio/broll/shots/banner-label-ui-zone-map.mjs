import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "标签连界面区", "category": "产品UI", "beats": ["product-ui", "steps"], "description": "两条粗体标签拉线连到应用界面的对应区域，说明设置在哪。", "id": "banner-label-ui-zone-map", "nameEn": "Banner Labels to UI Zones", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "list": ["拆解岗位", "匹配合适的人", "小步试点", "复盘再放大"]};

export const OPTIONS = {"content": "list", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
