import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "达人名单外联", "category": "产品UI", "beats": ["ranking", "steps"], "description": "智能体排好达人榜，用户批准后每行从已发走到已回。", "id": "ui-agent-shortlists-influencers", "nameEn": "Creator Outreach", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "app.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["获客", "406", "通过"], ["转化", "496", "通过"], ["复购", "489", "待复"], ["口碑", "482", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
