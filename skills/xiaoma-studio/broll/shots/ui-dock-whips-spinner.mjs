import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "代理审批托盘", "category": "产品UI", "beats": ["product-ui", "process"], "description": "四个助手卡托盘甩入，一个请求批准，快捷键通过后全部跑完。", "id": "ui-dock-whips-spinner", "nameEn": "Agent Approval Tray", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "studio.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["抖音", "427", "通过"], ["B 站", "420", "通过"], ["小红书", "413", "待复"], ["公众号", "406", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
