import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "纸质清单划线", "category": "口播叠加", "beats": ["list", "ranking"], "description": "口播人像旁一张米色纸上的编号清单，马克笔划过关键一行。", "id": "paper-list-highlighter", "nameEn": "Paper List Highlighter", "group": "list-reveal", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "定选题", "note": "一句话说清", "status": "是"}, {"label": "写钩子", "note": "前 3 秒留人"}, {"label": "拍口播", "note": "一镜到底", "status": "否"}, {"label": "剪成片", "note": "字幕 + B-roll"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "pills", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
