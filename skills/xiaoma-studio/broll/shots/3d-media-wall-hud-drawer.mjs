import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "斜墙素材筛选", "category": "产品UI", "beats": ["product-ui", "number"], "description": "倾斜的素材墙随提示词输入自动筛选，命中的片段浮起并计数。", "id": "3d-media-wall-hud-drawer", "nameEn": "Tilted Media Wall Filter", "group": "media-collage", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "presenter": "rounded", "selectIndex": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
