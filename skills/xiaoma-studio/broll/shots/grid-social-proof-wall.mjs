import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "口碑证据墙", "category": "产品UI", "beats": ["evidence", "quote"], "description": "真实社媒帖子录成画面，排成两行漂移的立体墙，同顶一个标题。", "id": "grid-social-proof-wall", "nameEn": "Social Proof Wall", "group": "media-collage", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "presenter": "rounded", "selectIndex": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
