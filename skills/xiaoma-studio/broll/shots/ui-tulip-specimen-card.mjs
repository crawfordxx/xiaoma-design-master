import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "标本检视器", "category": "产品UI", "beats": ["product-ui", "steps"], "description": "细线展开标本页，标题闪入，检查器逐模式放大扫描。", "id": "ui-tulip-specimen-card", "nameEn": "Specimen Inspector", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "list": ["接入 SDK", "配置密钥", "灰度发布", "全量上线"]};

export const OPTIONS = {"content": "list", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
