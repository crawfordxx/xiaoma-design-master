import { buildScene } from './_film-diagram-scenes-a.mjs';

export const defaults = {
  inputs: ['现场录像', '屏幕录制', '访谈录音'],
  outputs: ['长视频', '短视频', '文字稿', '图文帖', '音频版'],
};

export const meta = {
  zh: '多素材分发图',
  category: '图解步骤证据',
  beats: ['process', 'list'],
  description: '三张素材卡横排落位并连成一线，随后缩成顶部一行，向下分出五条支路，产出卡逐个落位。',
  id: 'diagram-pipeline-fanout',
  nameEn: 'Pipeline Fan-Out',
  group: 'diagram',
  duration: 6.8,
};

export default function build(ctx) { return buildScene('pipeline-fanout', ctx, defaults); }
