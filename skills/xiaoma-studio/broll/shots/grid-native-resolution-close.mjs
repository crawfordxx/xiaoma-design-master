import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "细节放大镜", "category": "发布片场景", "beats": ["evidence", "concept"], "description": "海面素材以原尺寸铺开，放大镜沿地平线滑过，画面缩成照片墙中心。", "id": "grid-native-resolution-close", "nameEn": "Detail Loupe", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
