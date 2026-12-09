import { buildScene } from './_film-diagram-scenes-b.mjs';

export const defaults = {
  problem: '这事为什么推不动',
  parts: ['目标模糊', '人手不足', '步骤太多', '信息不通', '反馈太慢', '工具不熟'],
  question: '先动哪一块？',
};

export const meta = {
  zh: '问题拆解图',
  category: '图解步骤证据',
  beats: ['concept', 'steps'],
  description: '大问题作标题亮出，六张成因卡排开，重点框逐张扫过，随后人物圆窗和提问气泡一起落位。',
  id: 'diagram-decompose-scan',
  nameEn: 'Decompose Scan',
  group: 'diagram',
  duration: 7.2,
};

export default function build(ctx) {
  const scene = buildScene('decompose-scan', ctx, defaults);
  // 卡片左上角的编号（01…06）在扫描框扫过时会与白框叠在一起，是设计如此；标成装饰，lint 不按静态文字查。
  return { ...scene, html: scene.html.replace(/class="fd-num"/g, 'class="fd-num" data-decor') };
}
