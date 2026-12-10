import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "同款照片叠卡", "category": "发布片场景", "beats": ["list", "concept"], "description": "全屏照缩成卡片，同款照片依次堆叠弹出，最后排成带勾的一行。", "id": "grid-photos-woman-stack", "nameEn": "One Look Stack", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "stack", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
