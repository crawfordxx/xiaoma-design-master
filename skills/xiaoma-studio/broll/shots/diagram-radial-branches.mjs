import { buildScene } from './_film-diagram-scenes-d.mjs';

export const defaults = {
  center: '一个结论',
  // 最多 3 个分支。分支文字给 4 个字（圆环旁排成 2×2）最整齐；横屏下 2–3 个字会被挤成每行一个字。
  peers: ['数据支持', '案例印证', '专家背书'],
  // 'solid' 实线辐条，'dotted' 点线辐条。
  connectorStyle: 'solid',
};

export const meta = {
  zh: '放射分支揭示',
  category: '图解步骤证据',
  beats: ['concept', 'process'],
  description: '中心概念固定不动，辐条依次画向三个分支并带出各自图标。',
  id: 'diagram-radial-branches',
  nameEn: 'Radial Branches',
  group: 'diagram',
  duration: 6.6,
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
  return buildScene('radial-branches', { ...ctx, data });
}
