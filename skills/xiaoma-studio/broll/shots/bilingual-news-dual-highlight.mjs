import { build as arch } from './arch/doc-evidence.mjs';

export const meta = {"zh": "双语对照高亮", "category": "图解步骤证据", "beats": ["evidence", "concept"], "description": "报道原文和白话版上下对照，对应短语同一时刻亮起。", "id": "bilingual-news-dual-highlight", "nameEn": "Dual Highlight News Clipping", "group": "doc-evidence", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"masthead": "平台创作者报告 · 2025", "title": "关键发现", "lines": ["高完播视频前 3 秒都有动作", "字幕让完播率提升 12%", "纯口播视频互动下降 23%", "结论：开头决定一切"], "highlight": [1], "box": 3, "callout": {"label": "关键数字", "note": "来自对照实验"}, "stamp": "已核实", "translation": ["Sample: 1,024", "Edited pages: 3.4x traffic", "Raw AI pages: +41% bounce", "Editing is not optional"]};

export const OPTIONS = {"style": "bilingual", "presenter": "dual"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
