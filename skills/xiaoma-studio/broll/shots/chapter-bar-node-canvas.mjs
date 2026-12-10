import { build as arch } from './arch/flow-nodes.mjs';

export const meta = {"zh": "章节节点画布", "category": "图解步骤证据", "beats": ["chapter", "steps", "timeline"], "description": "章节号与进度条压在步骤节点画布上，连线画到当前步。", "id": "chapter-bar-node-canvas", "nameEn": "Chapter Bar Node Canvas", "group": "flow-nodes", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "流程", "inputs": [{"label": "口播素材"}, {"label": "屏幕录制"}, {"label": "图文截图"}], "outputs": [{"label": "长视频"}, {"label": "短视频"}, {"label": "播客"}, {"label": "图文"}], "center": {"label": "一套流程", "note": "从素材到成品"}, "tiers": [{"label": "应用层", "note": "面向用户"}, {"label": "能力层", "note": "模型与工具"}, {"label": "数据层", "note": "素材与知识"}]};

export const OPTIONS = {"style": "fanout", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
