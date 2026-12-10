import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "照片拼字母", "category": "转场章节", "beats": ["transition", "list"], "description": "八张照片排成网格后逐个收成照片字母，再钻过字母进入全屏画面落到标题卡。", "id": "reveal-anatomy-panels-resolve", "nameEn": "Photo Letters", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
