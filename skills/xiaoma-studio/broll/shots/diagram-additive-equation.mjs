import { buildScene } from './_film-diagram-scenes-c.mjs';

export const defaults = {
  // 每项 { label, value }；value 里开头的数字会滚动计入，前缀和单位原样保留。
  components: [
    { label: '素材储备', value: '40%' },
    { label: '剪辑手法', value: '35%' },
    { label: '发布节奏', value: '25%' },
  ],
  result: '稳定更新',
  resultInitiallyVisible: false,
};

export const meta = {
  zh: '分块相加等式',
  category: '图解步骤证据',
  beats: ['process', 'number'],
  description: '素材块带加号依次落下，等号把它们合成一个高亮结果，数值随后计入。',
  id: 'diagram-additive-equation',
  nameEn: 'Additive Equation',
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
  // 直接给字符串时当作标签用。
  out.components = out.components.map(v => (typeof v === 'string' ? { label: v } : v && typeof v === 'object' ? v : {}));
  return out;
}

export default function build(ctx) {
  const data = fill(ctx.data);
  return buildScene('additive-equation', { ...ctx, data }, data);
}
