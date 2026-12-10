import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "四栏工作区巡览", "category": "产品UI", "beats": ["product-ui", "process"], "description": "四枚大胶囊缩进四栏工作区表头，镜头逐栏巡览、内容弹出，最后拉回到标题之下。", "id": "ui-pills-shrink-column", "nameEn": "Workspace Tour", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["响应", "485", "通过"], ["吞吐", "478", "通过"], ["错误率", "471", "待复"], ["延迟", "464", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
