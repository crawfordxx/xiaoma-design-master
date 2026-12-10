import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "灰墙过调色镜", "category": "发布片场景", "beats": ["process", "takeaway"], "description": "灰照片墙横移经过固定镜筒，逐张显出调色，在主图刹住再铺满全墙。", "id": "grid-hero-flies-through", "nameEn": "Grading Lens", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
