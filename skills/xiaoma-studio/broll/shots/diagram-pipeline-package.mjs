import { buildScene } from './_film-diagram-scenes-d.mjs';

export const defaults = {
  // 最多 3 个阶段，每阶段 4 个字以内；outputs 最多 3 个，每个 5 个字以内。
  stages: ['素材采集', '粗剪成片', '精修包装'],
  outputs: ['长视频成片', '短视频切片', '图文版文稿'],
  system: '内容生产流水线',
  outcome: '每周稳定交付',
};

export const meta = {
  zh: '管线打包成品',
  category: '图解步骤证据',
  beats: ['process', 'takeaway'],
  description: '各阶段连成链并扇出产出，随后收拢进一个带结果的盒装系统。',
  id: 'diagram-pipeline-package',
  nameEn: 'Pipeline Package',
  group: 'diagram',
  duration: 7.4,
};

// 用户数据覆盖示例内容：空数组或缺失项回退到示例，保证满额版式不塌。
function fill(raw) {
  const out = { ...defaults };
  for (const [k, v] of Object.entries(raw || {})) {
    if (Array.isArray(defaults[k])) out[k] = Array.isArray(v) && v.length ? v : defaults[k];
    else if (v !== undefined && v !== null) out[k] = v;
  }
  return out;
}

export default function build(ctx) {
  const data = fill(ctx.data);
  return buildScene('pipeline-package', { ...ctx, data });
}
