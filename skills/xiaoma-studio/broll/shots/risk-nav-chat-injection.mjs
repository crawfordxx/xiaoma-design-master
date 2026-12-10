import { build as arch } from './arch/flow-nodes.mjs';

export const meta = {"zh": "风险菜单注入", "category": "图解步骤证据", "beats": ["concept", "process"], "description": "风险菜单选中一项威胁，红色注入行射向助手对话框，适合安全讲解。", "id": "risk-nav-chat-injection", "nameEn": "Risk Menu Chat Injection", "group": "flow-nodes", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "结构", "inputs": [{"label": "请求"}, {"label": "鉴权"}, {"label": "日志"}], "outputs": [{"label": "结果"}, {"label": "缓存"}, {"label": "告警"}, {"label": "报表"}], "center": {"label": "统一网关", "note": "一次接入"}, "tiers": [{"label": "接入层", "note": "SDK 与 API"}, {"label": "服务层", "note": "计算与存储"}, {"label": "基础层", "note": "多region"}]};

export const OPTIONS = {"style": "arrows", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
