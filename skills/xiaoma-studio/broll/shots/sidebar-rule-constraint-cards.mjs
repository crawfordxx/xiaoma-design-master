import { build as arch } from './arch/doc-evidence.mjs';

export const meta = {"zh": "侧栏索引规则卡", "category": "图解步骤证据", "beats": ["list", "steps"], "description": "规则板旁立一条章节索引，每张规则卡落位、占位符吸附进来，对应章节同步点亮。", "id": "sidebar-rule-constraint-cards", "nameEn": "Sidebar Index Rule Cards", "group": "doc-evidence", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"masthead": "研究报告 · 2026", "title": "核心结论", "lines": ["样本：1,024 名创作者", "人工精编页面流量高 3.4 倍", "纯 AI 页面跳出率高 41%", "结论：编辑环节不可省略"], "highlight": [1], "box": 3, "callout": {"label": "关键数字", "note": "来自对照实验"}, "stamp": "已核实", "translation": ["Sample: 1,024", "Edited pages: 3.4x traffic", "Raw AI pages: +41% bounce", "Editing is not optional"]};

export const OPTIONS = {"style": "card", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
