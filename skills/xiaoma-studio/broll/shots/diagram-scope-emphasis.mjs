import { buildScene } from './_film-diagram-scenes-a.mjs';

export const defaults = {
  levels: ['全部业务', '本季目标', '本周动作'],
  items: ['梳理客户', '定好节奏', '拆到任务', '留出缓冲'],
  benefit: '先缩范围再动手',
  caution: '范围外的先记下',
};

export const meta = {
  zh: '范围聚焦图',
  category: '图解步骤证据',
  beats: ['concept', 'process'],
  description: '顶部三级范围逐级点亮，外圈套内圈的两层范围框落位，内圈里四张动作卡排开，重点描边绕内圈画一圈，底部亮出一句好处和一句提醒。',
  id: 'diagram-scope-emphasis',
  nameEn: 'Scope Emphasis',
  group: 'diagram',
  duration: 6.6,
};

export default function build(ctx) { return buildScene('scope-emphasis', ctx, defaults); }
