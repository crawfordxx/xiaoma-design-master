import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "执行轨迹填表", "category": "产品UI", "beats": ["process", "product-ui"], "description": "一侧智能体逐步打勾，另一侧表格一行行填满。", "id": "workspace-agent-trace-split", "nameEn": "Agent Trace Table Split", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "studio.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["抖音", "410", "通过"], ["B 站", "403", "通过"], ["小红书", "493", "待复"], ["公众号", "486", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
