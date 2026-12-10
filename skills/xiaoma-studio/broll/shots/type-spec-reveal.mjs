import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "口播旁玻璃参数板", "category": "口播叠加", "beats": ["presenter", "number"], "description": "口播旁的玻璃面板把一项关键数值数上去，再加两枚状态小标。", "id": "type-spec-reveal", "nameEn": "Glass Spec Count-Up Panel", "group": "list-reveal", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "定选题", "note": "一句话说清", "status": "是"}, {"label": "写钩子", "note": "前 3 秒留人"}, {"label": "拍口播", "note": "一镜到底", "status": "否"}, {"label": "剪成片", "note": "字幕 + B-roll"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "pills", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
