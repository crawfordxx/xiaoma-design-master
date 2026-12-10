import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "选框标语搭建", "category": "发布片场景", "beats": ["takeaway", "product-ui"], "description": "标语在设计选框里逐词搭起，手柄向外吸附，照片条立体展开，再切到提示卡。", "id": "cta-tagline-builds-between", "nameEn": "Selection Handles", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "fan", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
