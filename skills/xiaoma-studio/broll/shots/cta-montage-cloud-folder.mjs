import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "选图画布", "category": "发布片场景", "beats": ["product-ui", "list"], "description": "三个来源停靠进选图器，各勾两张，六张图飞出到情绪板画布。", "id": "cta-montage-cloud-folder", "nameEn": "Image Picker Canvas", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "board", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
