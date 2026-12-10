import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "全端同屏环绕", "category": "发布片场景", "beats": ["product-ui", "process"], "description": "近看笔记本上完成任务，镜头拉远露出手机同屏，终端、群聊、合并请求环绕排布。", "id": "reveal-laptop-phone-terminal", "nameEn": "Every Device", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "fan", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
