import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "墨尘碎裂", "category": "产品UI", "beats": ["evidence", "takeaway"], "description": "扫描标出房源里的个人信息，整张卡片碎成墨尘，高亮的结论句打出。", "id": "prompt-find-crumbles-ink", "nameEn": "Ink Dust Crumble", "group": "media-collage", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "presenter": "rounded", "selectIndex": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
