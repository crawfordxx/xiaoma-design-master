import { build as arch } from './arch/flow-nodes.mjs';

export const meta = {"zh": "生态矩阵点亮", "category": "图解步骤证据", "beats": ["concept", "ranking"], "description": "行业分层作行、玩家作列，吃下每一层的那家公司亮起。", "id": "industry-stack-ecosystem-matrix", "nameEn": "Layered Ecosystem Matrix", "group": "flow-nodes", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "结构", "inputs": [{"label": "访谈"}, {"label": "实录"}, {"label": "截图"}], "outputs": [{"label": "长视频"}, {"label": "短视频"}, {"label": "图文"}, {"label": "直播切片"}], "center": {"label": "一条内容流水线", "note": "从素材到发布"}, "tiers": [{"label": "选题层", "note": "看数据"}, {"label": "制作层", "note": "拍与剪"}, {"label": "分发层", "note": "多平台"}]};

export const OPTIONS = {"style": "pyramid", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
