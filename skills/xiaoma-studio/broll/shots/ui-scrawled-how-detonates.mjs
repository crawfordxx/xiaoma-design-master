import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "大词缩成问句", "category": "产品UI", "beats": ["concept", "list"], "description": "手绘下划线的巨大单词缩成问句开头并自动书写，关键词点亮，答案旁弹出五枚像素图标。", "id": "ui-scrawled-how-detonates", "nameEn": "Word to Question", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "typed": "统计本周营收"};

export const OPTIONS = {"content": "omnibox", "cursor": true, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
