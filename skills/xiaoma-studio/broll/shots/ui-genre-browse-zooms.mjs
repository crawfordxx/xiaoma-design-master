import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "海报墙入片选购", "category": "产品UI", "beats": ["product-ui", "process"], "description": "类型列表旁海报列升起，选中部落后推入播放器，给四处物件打标，再回放大成商品卡。", "id": "ui-genre-browse-zooms", "nameEn": "Shoppable Scene", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "presenter": "none", "selectIndex": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
