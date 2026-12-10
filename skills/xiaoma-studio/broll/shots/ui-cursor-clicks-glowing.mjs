import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "辉光点击开屏", "category": "产品UI", "beats": ["product-ui", "transition"], "description": "光标拖光尾点击发光球按钮，标题从中心炸开，网站以3D面旋入逐行搭好。", "id": "ui-cursor-clicks-glowing", "nameEn": "Glowing Click", "group": "ui-window", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "studio.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "rows": [["抖音", "490", "通过"], ["B 站", "483", "通过"], ["小红书", "476", "待复"], ["公众号", "469", "通过"]]};

export const OPTIONS = {"content": "table", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
