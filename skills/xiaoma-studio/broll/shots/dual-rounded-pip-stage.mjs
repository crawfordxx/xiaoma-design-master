import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "双窗访谈台", "category": "口播叠加", "beats": ["presenter", "quote"], "description": "主持人与嘉宾各占一个圆角窗，嘉宾名牌擦入画面。", "id": "dual-rounded-pip-stage", "nameEn": "Dual Window Interview Stage", "group": "list-reveal", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "定选题", "note": "一句话说清", "status": "是"}, {"label": "写钩子", "note": "前 3 秒留人"}, {"label": "拍口播", "note": "一镜到底", "status": "否"}, {"label": "剪成片", "note": "字幕 + B-roll"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "pills", "presenter": "dual"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
