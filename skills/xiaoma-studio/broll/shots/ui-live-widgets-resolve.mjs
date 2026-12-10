import { build as arch } from './arch/flow-nodes.mjs';

export const meta = {"zh": "健康组件四宫格", "category": "产品UI", "beats": ["product-ui", "number"], "description": "四块健康组件依次亮起并滚动数字，收拢成标题，随后敲入问题弹出答案。", "id": "ui-live-widgets-resolve", "nameEn": "Health Widgets", "group": "flow-nodes", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "流程", "inputs": [{"label": "请求"}, {"label": "鉴权"}, {"label": "日志"}], "outputs": [{"label": "结果"}, {"label": "缓存"}, {"label": "告警"}, {"label": "报表"}], "center": {"label": "统一网关", "note": "一次接入"}, "tiers": [{"label": "接入层", "note": "SDK 与 API"}, {"label": "服务层", "note": "计算与存储"}, {"label": "基础层", "note": "多region"}]};

export const OPTIONS = {"style": "hub", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
