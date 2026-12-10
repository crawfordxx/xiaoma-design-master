import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "热力扫描", "category": "产品UI", "beats": ["product-ui", "evidence", "number"], "description": "城市天际线变热力图，读数钉在楼上，逐段清回实拍后推近。", "id": "ui-thermal-scan-glass", "nameEn": "Heat Scan", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "list": ["接入 SDK", "配置密钥", "灰度发布", "全量上线"]};

export const OPTIONS = {"content": "list", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
