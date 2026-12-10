import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "菜单滑入行情", "category": "产品UI", "beats": ["product-ui", "chart"], "description": "菜单卡绘入填满，光标选定后铺成行情应用并画出走势。", "id": "prompt-menu-card-fills", "nameEn": "Menu to Markets", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["响应", "408", "通过"], ["吞吐", "401", "通过"], ["错误率", "491", "待复"], ["延迟", "484", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
