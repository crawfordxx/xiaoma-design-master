import { build as arch } from './arch/flow-nodes.mjs';

export const meta = {"zh": "倒置三问漏斗", "category": "图解步骤证据", "beats": ["concept", "steps"], "description": "一页纸落到倒置漏斗上，三层逐个打勾，结论从下方弹出。", "id": "inverted-trust-funnel-questions", "nameEn": "Inverted Question Funnel", "group": "flow-nodes", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "结构", "inputs": [{"label": "访谈"}, {"label": "实录"}, {"label": "截图"}], "outputs": [{"label": "长视频"}, {"label": "短视频"}, {"label": "图文"}, {"label": "直播切片"}], "center": {"label": "一条内容流水线", "note": "从素材到发布"}, "tiers": [{"label": "选题层", "note": "看数据"}, {"label": "制作层", "note": "拍与剪"}, {"label": "分发层", "note": "多平台"}]};

export const OPTIONS = {"style": "layers", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
