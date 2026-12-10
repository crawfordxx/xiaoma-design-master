import { build as arch } from './arch/doc-evidence.mjs';

export const meta = {"zh": "帖文翻译对照", "category": "图解步骤证据", "beats": ["quote", "evidence"], "description": "满是术语的帖文配附片，随后一句通俗译文落在下方。", "id": "social-post-translated-evidence", "nameEn": "Post With Translation", "group": "doc-evidence", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"masthead": "平台创作者报告 · 2025", "title": "关键发现", "lines": ["高完播视频前 3 秒都有动作", "字幕让完播率提升 12%", "纯口播视频互动下降 23%", "结论：开头决定一切"], "highlight": [1], "box": 3, "callout": {"label": "关键数字", "note": "来自对照实验"}, "stamp": "已核实", "translation": ["Sample: 1,024", "Edited pages: 3.4x traffic", "Raw AI pages: +41% bounce", "Editing is not optional"]};

export const OPTIONS = {"style": "bilingual", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
