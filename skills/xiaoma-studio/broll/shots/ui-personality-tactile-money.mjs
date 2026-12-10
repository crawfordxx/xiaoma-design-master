import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "云朵省钱伙伴", "category": "产品UI", "beats": ["product-ui", "chart"], "description": "省钱应用里云朵伙伴挥手，镜头推近，等级卡填满；硬币沿光轨旋转，图标与名称落定。", "id": "ui-personality-tactile-money", "nameEn": "Savings Buddy", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "studio.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["抖音", "479", "通过"], ["B 站", "472", "通过"], ["小红书", "465", "待复"], ["公众号", "458", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
