import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "取景框锁定", "category": "发布片场景", "beats": ["concept", "process"], "description": "深色网格板转向观众，三分线与取景框锁住主体，随后铺满全屏。", "id": "grid-grid-panel-swings", "nameEn": "Framing Guides", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "board", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
