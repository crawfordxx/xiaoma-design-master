import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "焦点环扫广告位", "category": "发布片场景", "beats": ["product-ui", "process"], "description": "影音首页落定，焦点环停在精选架，上滑进带实拍的广告排，逐格移向预订码。", "id": "grid-home-page-scrolls", "nameEn": "TV Ad Row", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "fan", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
