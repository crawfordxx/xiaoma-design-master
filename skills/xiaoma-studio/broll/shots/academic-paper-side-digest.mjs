import { build as arch } from './arch/doc-evidence.mjs';

export const meta = {"zh": "论文高亮摘要", "category": "图解步骤证据", "beats": ["evidence", "takeaway"], "description": "荧光笔标出论文里的一行，旁边落下它的白话结论。", "id": "academic-paper-side-digest", "nameEn": "Paper Highlight Digest", "group": "doc-evidence", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"masthead": "性能评测报告 · 2026", "title": "结论", "lines": ["并发 1 万时 P95 为 180ms", "错误率 0.02%", "成本下降 37%", "结论：满足商用要求"], "highlight": [1], "box": 3, "callout": {"label": "关键数字", "note": "来自对照实验"}, "stamp": "已核实", "translation": ["Sample: 1,024", "Edited pages: 3.4x traffic", "Raw AI pages: +41% bounce", "Editing is not optional"]};

export const OPTIONS = {"style": "paper", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
