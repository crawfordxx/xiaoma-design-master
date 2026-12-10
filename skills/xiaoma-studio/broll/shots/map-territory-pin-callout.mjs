import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "地图落点圈地", "category": "图解步骤证据", "beats": ["concept", "evidence"], "description": "图钉落在地图上，区域铺满颜色，旁边打开一张实拍卡。", "id": "map-territory-pin-callout", "nameEn": "Map Pin Territory Callout", "group": "list-reveal", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "定选题", "note": "一句话说清", "status": "是"}, {"label": "写钩子", "note": "前 3 秒留人"}, {"label": "拍口播", "note": "一镜到底", "status": "否"}, {"label": "剪成片", "note": "字幕 + B-roll"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "cards", "presenter": "none", "numbered": true};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
