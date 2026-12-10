import { build as arch } from './arch/doc-evidence.mjs';

export const meta = {"zh": "杂志专题跨页", "category": "图解步骤证据", "beats": ["evidence"], "description": "红色刊头的杂志跨页，专题标题配大图，马克笔划出重点。", "id": "magazine-feature-spread", "nameEn": "Magazine Feature Spread", "group": "doc-evidence", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"masthead": "研究报告 · 2026", "title": "核心结论", "lines": ["样本：1,024 名创作者", "人工精编页面流量高 3.4 倍", "纯 AI 页面跳出率高 41%", "结论：编辑环节不可省略"], "highlight": [1], "box": 3, "callout": {"label": "关键数字", "note": "来自对照实验"}, "stamp": "已核实", "translation": ["Sample: 1,024", "Edited pages: 3.4x traffic", "Raw AI pages: +41% bounce", "Editing is not optional"]};

export const OPTIONS = {"style": "card", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
