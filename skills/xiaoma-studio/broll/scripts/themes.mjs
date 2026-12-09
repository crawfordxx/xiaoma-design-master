// 16 套视觉风格（令牌）+ 4 种画幅的字幕安全区。
// 每套风格有固定 id、编号、英文名、中文名 zh 和一句适用说明 chan。
// 全系不用紫色。正文 Inter，中文回退 PingFang SC / Noto Sans CJK；.display 大标题由 builder 的成片层换成得意黑。
// 表面模式 surfaceMode：grid（网格底）/ ink-border（描边+硬阴影）/ glass（玻璃）/ editorial（纸张）/ cutting-mat（切割垫）/ 3d-dark（暗色立体）。

const noiseDataUri =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.14'/%3E%3C/svg%3E\")";

export const STYLES_16 = [
  {
    id: 'black-grid-white', num: '01', name: 'Black Grid', nameEn: 'Black Grid', chan: 'The default. Product launches and minimal tech.',
    mode: 'dark', surfaceMode: 'grid', hasNoise: false,
    bg: '#08090c',
    bgImage: [
      'radial-gradient(ellipse 74% 52% at 50% 0%, rgba(255,255,255,0.075), transparent 68%)',
      'linear-gradient(rgba(255,255,255,0.115) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(255,255,255,0.115) 1px, transparent 1px)',
      'linear-gradient(rgba(255,255,255,0.048) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(255,255,255,0.048) 1px, transparent 1px)',
    ].join(', '),
    bgSize: '100% 100%, 192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: 'rgba(18,21,28,0.84)', surface2: 'rgba(26,30,40,0.90)',
    ink: '#ffffff', canvasInk: '#ffffff', muted: '#9ca3af',
    accent: '#ffffff', accent2: '#38bdf8', accentInk: '#08090c',
    pos: '#22c55e', neg: '#ef4444', warn: '#f59e0b',
    rule: 'rgba(255,255,255,0.14)', border: '1.5px solid rgba(255,255,255,0.20)',
    radius: '16px', shadow: '0 24px 60px rgba(0,0,0,0.68)',
    glass: 'rgba(18,21,28,0.72)', 'glass-strong': 'rgba(24,28,38,0.88)',
    'glass-border': 'rgba(255,255,255,0.20)', 'glass-edge': 'rgba(0,0,0,0.55)',
    'glass-hi': 'rgba(255,255,255,0.14)', 'glass-shadow': '0 28px 68px rgba(0,0,0,0.75)',
    grid: 'rgba(255,255,255,0.048)', 'grid-major': 'rgba(255,255,255,0.115)', blur: '20px',
  },
  {
    id: 'pure-bw', num: '02', name: 'Black Outline', nameEn: 'Black Outline', chan: 'Tools, tutorials and productivity.',
    mode: 'light', surfaceMode: 'ink-border', hasNoise: false,
    bg: '#ffffff',
    bgImage: [
      'linear-gradient(rgba(10,10,10,0.105) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(10,10,10,0.105) 1px, transparent 1px)',
      'linear-gradient(rgba(10,10,10,0.05) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(10,10,10,0.05) 1px, transparent 1px)',
    ].join(', '),
    bgSize: '176px 176px, 176px 176px, 44px 44px, 44px 44px',
    surface: '#ffffff', surface2: '#f6f6f7',
    ink: '#0a0a0a', canvasInk: '#0a0a0a', muted: '#525252',
    accent: '#0a0a0a', accent2: '#2563eb', accentInk: '#ffffff',
    pos: '#16a34a', neg: '#dc2626', warn: '#d97706',
    rule: 'rgba(10,10,10,0.16)', border: '2px solid #0a0a0a',
    radius: '12px', shadow: '6px 6px 0px #0a0a0a',
    glass: 'rgba(255,255,255,0.92)', 'glass-strong': 'rgba(255,255,255,0.98)',
    'glass-border': '#0a0a0a', 'glass-edge': 'rgba(0,0,0,0.10)',
    'glass-hi': '#ffffff', 'glass-shadow': '6px 6px 0px #0a0a0a',
    grid: 'rgba(10,10,10,0.05)', 'grid-major': 'rgba(10,10,10,0.105)', blur: '0px',
  },
  {
    id: 'dark-yellow-grid', num: '03', name: 'Dark Yellow Grid', nameEn: 'Dark Yellow Grid', chan: 'Tech explainers with a bold yellow highlight.',
    mode: 'dark', surfaceMode: 'grid', hasNoise: true,
    bg: '#0e1015',
    bgImage: [
      'radial-gradient(ellipse 68% 54% at 80% 14%, rgba(255,230,0,0.085), transparent 62%)',
      'radial-gradient(ellipse 62% 50% at 16% 86%, rgba(56,189,248,0.055), transparent 62%)',
      'linear-gradient(rgba(255,230,0,0.095) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(255,230,0,0.095) 1px, transparent 1px)',
      'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
    ].join(', '),
    bgSize: '100% 100%, 100% 100%, 192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: 'rgba(22,25,33,0.86)', surface2: 'rgba(30,35,46,0.92)',
    ink: '#f8fafc', canvasInk: '#f8fafc', muted: '#9ca3af',
    accent: '#ffe600', accent2: '#38bdf8', accentInk: '#0e1015',
    pos: '#34d399', neg: '#f87171', warn: '#fbbf24',
    rule: 'rgba(255,230,0,0.20)', border: '1.5px solid rgba(255,230,0,0.38)',
    radius: '16px', shadow: '0 24px 58px rgba(0,0,0,0.62)',
    glass: 'rgba(22,25,33,0.74)', 'glass-strong': 'rgba(28,33,44,0.88)',
    'glass-border': 'rgba(255,230,0,0.34)', 'glass-edge': 'rgba(0,0,0,0.52)',
    'glass-hi': 'rgba(255,230,0,0.12)', 'glass-shadow': '0 28px 66px rgba(0,0,0,0.72)',
    grid: 'rgba(255,255,255,0.045)', 'grid-major': 'rgba(255,230,0,0.095)', blur: '18px',
  },
  {
    id: 'frosted-white', num: '04', name: 'Frosted White', nameEn: 'Frosted White', chan: 'Clean and bright, fits any topic.',
    mode: 'light', surfaceMode: 'glass', hasNoise: false,
    bg: '#f5f8fd',
    bgImage: [
      'radial-gradient(ellipse 68% 58% at 84% 14%, rgba(37,99,235,0.12), transparent 62%)',
      'radial-gradient(ellipse 60% 52% at 14% 82%, rgba(14,165,233,0.09), transparent 60%)',
      'linear-gradient(rgba(15,23,42,0.085) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(15,23,42,0.085) 1px, transparent 1px)',
      'linear-gradient(rgba(15,23,42,0.045) 1px, transparent 1px)',
      'linear-gradient(90deg, rgba(15,23,42,0.045) 1px, transparent 1px)',
    ].join(', '),
    bgSize: '100% 100%, 100% 100%, 192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: 'rgba(255,255,255,0.78)', surface2: 'rgba(241,246,253,0.86)',
    ink: '#0f172a', canvasInk: '#0f172a', muted: '#475569',
    accent: '#2563eb', accent2: '#0ea5e9', accentInk: '#ffffff',
    pos: '#059669', neg: '#dc2626', warn: '#d97706',
    rule: 'rgba(15,23,42,0.10)', border: '1.5px solid rgba(255,255,255,0.92)',
    radius: '22px', shadow: '0 22px 54px -18px rgba(15,23,42,0.13), 0 4px 14px -4px rgba(15,23,42,0.05)',
    glass: 'rgba(255,255,255,0.64)', 'glass-strong': 'rgba(255,255,255,0.84)',
    'glass-border': 'rgba(255,255,255,0.94)', 'glass-edge': 'rgba(15,23,42,0.07)',
    'glass-hi': 'rgba(255,255,255,0.98)', 'glass-shadow': '0 26px 64px -20px rgba(15,23,42,0.16), 0 4px 16px -4px rgba(15,23,42,0.06)',
    grid: 'rgba(15,23,42,0.045)', 'grid-major': 'rgba(15,23,42,0.085)', blur: '26px',
  },
  {
    id: 'craft-green-mat', num: '05', name: 'Green Cutting Mat', nameEn: 'Green Cutting Mat', chan: 'Hands-on breakdowns and craft-style collages.',
    mode: 'mixed', surfaceMode: 'cutting-mat', hasNoise: false,
    bg: '#174834',
    bgImage: 'linear-gradient(rgba(255,255,255,0.11) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(255,255,255,0.11) 1.5px, transparent 1.5px), linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
    bgSize: '180px 180px, 180px 180px, 45px 45px, 45px 45px',
    surface: '#faf7ef', surface2: '#f0eadb',
    ink: '#15201b', canvasInk: '#ecfdf5', muted: '#4b5e54',
    accent: '#facc15', accent2: '#ef4444', accentInk: '#15201b',
    pos: '#15803d', neg: '#dc2626', warn: '#d97706',
    rule: 'rgba(21,32,27,0.16)', border: '2px solid rgba(21,32,27,0.28)',
    radius: '12px', shadow: '0 18px 36px rgba(0,0,0,0.36)',
    glass: 'rgba(250,247,239,0.92)', 'glass-strong': 'rgba(250,247,239,0.98)',
    'glass-border': 'rgba(21,32,27,0.22)', 'glass-edge': 'rgba(0,0,0,0.25)',
    'glass-hi': 'rgba(255,255,255,0.85)', 'glass-shadow': '0 22px 44px rgba(0,0,0,0.40)',
    grid: 'rgba(255,255,255,0.05)', 'grid-major': 'rgba(255,255,255,0.11)', blur: '4px',
  },
  {
    id: 'ice-blue-lab', num: '06', name: 'Ice Blue Lab', nameEn: 'Ice Blue Lab', chan: 'Research, papers and science breakdowns.',
    mode: 'light', surfaceMode: 'editorial', hasNoise: false,
    bg: '#e6effa',
    bgImage: 'linear-gradient(rgba(30,64,175,0.11) 1px, transparent 1px), linear-gradient(90deg, rgba(30,64,175,0.11) 1px, transparent 1px), linear-gradient(rgba(30,64,175,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(30,64,175,0.05) 1px, transparent 1px)',
    bgSize: '176px 176px, 176px 176px, 44px 44px, 44px 44px',
    surface: 'rgba(255,255,255,0.86)', surface2: '#edf4fc',
    ink: '#0f172a', canvasInk: '#0f172a', muted: '#475569',
    accent: '#dc2626', accent2: '#2563eb', accentInk: '#ffffff',
    pos: '#16a34a', neg: '#dc2626', warn: '#ea580c',
    rule: 'rgba(37,99,235,0.18)', border: '1.5px solid #93c5fd',
    radius: '14px', shadow: '0 14px 32px rgba(30,58,138,0.10)',
    glass: 'rgba(255,255,255,0.82)', 'glass-strong': 'rgba(255,255,255,0.95)',
    'glass-border': '#93c5fd', 'glass-edge': 'rgba(30,58,138,0.10)',
    'glass-hi': '#ffffff', 'glass-shadow': '0 18px 40px rgba(30,58,138,0.14)',
    grid: 'rgba(30,64,175,0.05)', 'grid-major': 'rgba(30,64,175,0.11)', blur: '14px',
  },
  {
    id: 'wallstreet-crimson-gold', num: '07', name: 'Crimson and Gold', nameEn: 'Crimson and Gold', chan: 'Finance, markets and money stories.',
    mode: 'dark', surfaceMode: '3d-dark', hasNoise: false,
    bg: '#1c060a',
    bgImage: 'radial-gradient(circle at 50% 15%, rgba(127,29,29,0.52) 0%, transparent 66%), linear-gradient(rgba(250,204,21,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,0.10) 1px, transparent 1px), linear-gradient(rgba(250,204,21,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,0.045) 1px, transparent 1px)',
    bgSize: '100% 100%, 192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: 'rgba(40,10,16,0.90)', surface2: 'rgba(58,14,23,0.94)',
    ink: '#fefce8', canvasInk: '#fefce8', muted: '#fca5a5',
    accent: '#eab308', accent2: '#ef4444', accentInk: '#1c1917',
    pos: '#22c55e', neg: '#ef4444', warn: '#facc15',
    rule: 'rgba(234,179,8,0.28)', border: '1.5px solid rgba(234,179,8,0.65)',
    radius: '14px', shadow: '0 22px 54px rgba(0,0,0,0.68)',
    glass: 'rgba(40,10,16,0.78)', 'glass-strong': 'rgba(54,14,22,0.92)',
    'glass-border': 'rgba(234,179,8,0.52)', 'glass-edge': 'rgba(0,0,0,0.55)',
    'glass-hi': 'rgba(250,204,21,0.20)', 'glass-shadow': '0 28px 64px rgba(0,0,0,0.72)',
    grid: 'rgba(250,204,21,0.045)', 'grid-major': 'rgba(250,204,21,0.10)', blur: '14px',
  },
  {
    id: 'sandbox-mint-stack', num: '08', name: 'Charcoal Mint', nameEn: 'Charcoal Mint', chan: 'Business strategy and company rivalries.',
    mode: 'mixed', surfaceMode: '3d-dark', hasNoise: false,
    bg: '#11161e',
    bgImage: 'radial-gradient(circle at 50% 0%, rgba(16,185,129,0.16), transparent 55%), linear-gradient(rgba(52,211,153,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.10) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
    bgSize: '100% 100%, 192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: '#ecfdf5', surface2: '#d1fae5',
    ink: '#064e3b', canvasInk: '#ecfdf5', muted: '#065f46',
    accent: '#047857', accent2: '#0284c7', accentInk: '#ffffff',
    pos: '#059669', neg: '#e11d48', warn: '#d97706',
    rule: 'rgba(6,78,59,0.18)', border: '2px solid #34d399',
    radius: '16px', shadow: '0 22px 50px rgba(0,0,0,0.52)',
    glass: 'rgba(236,253,245,0.90)', 'glass-strong': 'rgba(236,253,245,0.97)',
    'glass-border': '#34d399', 'glass-edge': 'rgba(0,0,0,0.35)',
    'glass-hi': '#ffffff', 'glass-shadow': '0 26px 56px rgba(0,0,0,0.55)',
    grid: 'rgba(255,255,255,0.04)', 'grid-major': 'rgba(52,211,153,0.10)', blur: '12px',
  },
  {
    id: 'pitch-neon-lime', num: '09', name: 'Neon Lime', nameEn: 'Neon Lime', chan: 'AI tool tests and product reviews.',
    mode: 'dark', surfaceMode: 'glass', hasNoise: false,
    bg: '#080a0b',
    bgImage: 'radial-gradient(circle at 80% 12%, rgba(163,230,53,0.12), transparent 46%), linear-gradient(rgba(163,230,53,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,0.10) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
    bgSize: '100% 100%, 192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: '#15191f', surface2: '#1f252e',
    ink: '#ffffff', canvasInk: '#ffffff', muted: '#a1a1aa',
    accent: '#bef264', accent2: '#38bdf8', accentInk: '#090a0c',
    pos: '#a3e635', neg: '#fb7185', warn: '#facc15',
    rule: 'rgba(190,242,100,0.22)', border: '1.5px solid rgba(163,230,53,0.65)',
    radius: '18px', shadow: '0 22px 54px rgba(0,0,0,0.72)',
    glass: 'rgba(21,25,31,0.74)', 'glass-strong': 'rgba(26,31,39,0.88)',
    'glass-border': 'rgba(163,230,53,0.48)', 'glass-edge': 'rgba(0,0,0,0.5)',
    'glass-hi': 'rgba(190,242,100,0.16)', 'glass-shadow': '0 28px 66px rgba(0,0,0,0.78)',
    grid: 'rgba(255,255,255,0.04)', 'grid-major': 'rgba(163,230,53,0.10)', blur: '20px',
  },
  {
    id: 'walnut-studio-cyan', num: '10', name: 'Walnut and Teal', nameEn: 'Walnut and Teal', chan: 'Film, audio and gear explainers.',
    mode: 'dark', surfaceMode: 'grid', hasNoise: false,
    bg: '#221812',
    bgImage: 'linear-gradient(rgba(255,220,180,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,220,180,0.12) 1px, transparent 1px), linear-gradient(rgba(255,220,180,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,220,180,0.05) 1px, transparent 1px)',
    bgSize: '176px 176px, 176px 176px, 44px 44px, 44px 44px',
    surface: '#31231a', surface2: '#3f2e22',
    ink: '#fef3c7', canvasInk: '#fef3c7', muted: '#d6c7b8',
    accent: '#2dd4bf', accent2: '#f59e0b', accentInk: '#042f2e',
    pos: '#2dd4bf', neg: '#f87171', warn: '#fbbf24',
    rule: 'rgba(45,212,191,0.25)', border: '1.5px solid rgba(45,212,191,0.65)',
    radius: '12px', shadow: '0 20px 48px rgba(0,0,0,0.55)',
    glass: 'rgba(49,35,26,0.80)', 'glass-strong': 'rgba(60,43,32,0.92)',
    'glass-border': 'rgba(45,212,191,0.50)', 'glass-edge': 'rgba(0,0,0,0.45)',
    'glass-hi': 'rgba(254,243,199,0.14)', 'glass-shadow': '0 24px 56px rgba(0,0,0,0.60)',
    grid: 'rgba(255,220,180,0.05)', 'grid-major': 'rgba(255,220,180,0.12)', blur: '14px',
  },
  {
    id: 'noir-crimson-spec', num: '11', name: 'Black and Red', nameEn: 'Black and Red', chan: 'Science deep dives and hard numbers.',
    mode: 'dark', surfaceMode: 'editorial', hasNoise: false,
    bg: '#08090c',
    bgImage: 'linear-gradient(180deg, rgba(239,68,68,0.12) 0%, transparent 42%), linear-gradient(rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.042) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.042) 1px, transparent 1px)',
    bgSize: '100% 100%, 192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: '#111318', surface2: '#191d26',
    ink: '#ffffff', canvasInk: '#ffffff', muted: '#a1a1aa',
    accent: '#ef4444', accent2: '#f59e0b', accentInk: '#ffffff',
    pos: '#22c55e', neg: '#ef4444', warn: '#f59e0b',
    rule: 'rgba(239,68,68,0.32)', border: '1.5px solid rgba(239,68,68,0.68)',
    radius: '10px', shadow: '0 22px 54px rgba(0,0,0,0.68)',
    glass: 'rgba(17,19,24,0.82)', 'glass-strong': 'rgba(22,25,33,0.94)',
    'glass-border': 'rgba(239,68,68,0.58)', 'glass-edge': 'rgba(0,0,0,0.55)',
    'glass-hi': 'rgba(255,255,255,0.12)', 'glass-shadow': '0 26px 60px rgba(0,0,0,0.72)',
    grid: 'rgba(255,255,255,0.042)', 'grid-major': 'rgba(255,255,255,0.10)', blur: '12px',
  },
  {
    id: 'paper-ink-orange', num: '12', name: 'Warm Paper', nameEn: 'Warm Paper', chan: 'Essays and stories with a hand-made feel.',
    mode: 'light', surfaceMode: 'ink-border', hasNoise: false,
    bg: '#f5ede0',
    bgImage: 'radial-gradient(rgba(48,40,31,0.085) 1.2px, transparent 0)',
    bgSize: '28px 28px',
    surface: '#fffdf8', surface2: '#f6efe2',
    ink: '#1c1917', canvasInk: '#1c1917', muted: '#6b5e4c',
    accent: '#ea580c', accent2: '#0f766e', accentInk: '#ffffff',
    pos: '#15803d', neg: '#dc2626', warn: '#ea580c',
    rule: 'rgba(28,25,23,0.20)', border: '2.5px solid #1c1917',
    radius: '12px', shadow: '6px 6px 0px #1c1917',
    glass: 'rgba(255,253,248,0.94)', 'glass-strong': '#fffdf8',
    'glass-border': '#1c1917', 'glass-edge': 'rgba(28,25,23,0.14)',
    'glass-hi': '#ffffff', 'glass-shadow': '6px 6px 0px #1c1917',
    grid: 'rgba(48,40,31,0.065)', 'grid-major': 'rgba(48,40,31,0.12)', blur: '0px',
  },
  {
    id: 'grunge-vintage-sand', num: '13', name: 'Vintage Parchment', nameEn: 'Vintage Parchment', chan: 'History and old-versus-new stories.',
    mode: 'mixed', surfaceMode: 'editorial', hasNoise: true,
    bg: '#16161a',
    bgImage: 'linear-gradient(rgba(255,255,255,0.095) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.095) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
    bgSize: '192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: '#ebe0cc', surface2: '#dfd0b5',
    ink: '#291d14', canvasInk: '#f5f5f4', muted: '#6b5340',
    accent: '#b91c1c', accent2: '#d97706', accentInk: '#ffffff',
    pos: '#15803d', neg: '#b91c1c', warn: '#b45309',
    rule: 'rgba(41,29,20,0.22)', border: '2px solid #9a3412',
    radius: '12px', shadow: '0 22px 48px rgba(0,0,0,0.58)',
    glass: 'rgba(235,224,204,0.92)', 'glass-strong': 'rgba(235,224,204,0.98)',
    'glass-border': '#9a3412', 'glass-edge': 'rgba(0,0,0,0.4)',
    'glass-hi': 'rgba(255,255,255,0.5)', 'glass-shadow': '0 26px 56px rgba(0,0,0,0.62)',
    grid: 'rgba(255,255,255,0.04)', 'grid-major': 'rgba(255,255,255,0.095)', blur: '0px',
  },
  {
    id: 'studio-silver-noir', num: '14', name: 'Titanium Silver', nameEn: 'Titanium Silver', chan: 'Premium product launches.',
    mode: 'mixed', surfaceMode: 'glass', hasNoise: false,
    bg: '#cfd7e3',
    bgImage: 'radial-gradient(circle at 50% 20%, rgba(255,255,255,0.55) 0%, transparent 64%), linear-gradient(rgba(15,23,42,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.10) 1px, transparent 1px), linear-gradient(rgba(15,23,42,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.045) 1px, transparent 1px)',
    bgSize: '100% 100%, 192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: '#111318', surface2: '#1b1f29',
    ink: '#f8fafc', canvasInk: '#0f172a', muted: '#94a3b8',
    accent: '#f97316', accent2: '#38bdf8', accentInk: '#ffffff',
    pos: '#22c55e', neg: '#ef4444', warn: '#f97316',
    rule: 'rgba(255,255,255,0.15)', border: '1.5px solid rgba(255,255,255,0.20)',
    radius: '20px', shadow: '0 26px 60px rgba(15,23,42,0.36)',
    glass: 'rgba(17,19,24,0.86)', 'glass-strong': 'rgba(23,26,34,0.95)',
    'glass-border': 'rgba(255,255,255,0.22)', 'glass-edge': 'rgba(15,23,42,0.28)',
    'glass-hi': 'rgba(255,255,255,0.16)', 'glass-shadow': '0 30px 68px rgba(15,23,42,0.40)',
    grid: 'rgba(15,23,42,0.045)', 'grid-major': 'rgba(15,23,42,0.10)', blur: '18px',
  },
  {
    id: 'cobalt-course', num: '15', name: 'Cobalt Blue', nameEn: 'Cobalt Blue', chan: 'Courses, tutorials and lessons.',
    mode: 'dark', surfaceMode: 'editorial', hasNoise: false,
    bg: '#0042c7',
    bgImage: 'linear-gradient(rgba(255,255,255,0.11) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.11) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
    bgSize: '192px 192px, 192px 192px, 48px 48px, 48px 48px',
    surface: 'rgba(6,38,126,0.90)', surface2: 'rgba(11,53,164,0.94)',
    ink: '#ffffff', canvasInk: '#ffffff', muted: '#bfdbfe',
    accent: '#ff8a00', accent2: '#38bdf8', accentInk: '#0b1120',
    pos: '#4ade80', neg: '#fb7185', warn: '#fbbf24',
    rule: 'rgba(255,255,255,0.24)', border: '1.5px solid rgba(255,255,255,0.36)',
    radius: '16px', shadow: '0 22px 50px rgba(0,20,80,0.44)',
    glass: 'rgba(6,38,126,0.78)', 'glass-strong': 'rgba(8,46,148,0.92)',
    'glass-border': 'rgba(255,255,255,0.36)', 'glass-edge': 'rgba(0,15,60,0.38)',
    'glass-hi': 'rgba(255,255,255,0.22)', 'glass-shadow': '0 26px 58px rgba(0,20,80,0.48)',
    grid: 'rgba(255,255,255,0.05)', 'grid-major': 'rgba(255,255,255,0.11)', blur: '14px',
  },
  {
    id: 'terracotta-desk-grid', num: '16', name: 'Terracotta Desk', nameEn: 'Terracotta Desk', chan: 'Planning, journaling and daily routines.',
    mode: 'mixed', surfaceMode: 'grid', hasNoise: false,
    bg: '#c49570',
    bgImage: 'linear-gradient(rgba(255,255,255,0.24) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(255,255,255,0.24) 1.5px, transparent 1.5px)',
    bgSize: '42px 42px',
    surface: '#ffffff', surface2: '#faf5ef',
    ink: '#291d16', canvasInk: '#fffbeb', muted: '#785c48',
    accent: '#0d9488', accent2: '#ea580c', accentInk: '#ffffff',
    pos: '#0d9488', neg: '#dc2626', warn: '#d97706',
    rule: 'rgba(67,40,24,0.16)', border: '2px solid rgba(67,40,24,0.24)',
    radius: '18px', shadow: '0 22px 46px rgba(67,40,24,0.28)',
    glass: 'rgba(255,255,255,0.88)', 'glass-strong': 'rgba(255,255,255,0.97)',
    'glass-border': 'rgba(255,255,255,0.95)', 'glass-edge': 'rgba(67,40,24,0.14)',
    'glass-hi': '#ffffff', 'glass-shadow': '0 24px 52px rgba(67,40,24,0.28)',
    grid: 'rgba(255,255,255,0.20)', 'grid-major': 'rgba(255,255,255,0.32)', blur: '14px',
  },
];

export const STYLE_ZH = {
  'black-grid-white': ['黑底白格', '默认。产品发布、极简科技。'],
  'pure-bw': ['黑白描边', '工具、教程、效率类。'],
  'dark-yellow-grid': ['暗底黄格', '科技解说，需要醒目的黄色强调。'],
  'frosted-white': ['磨砂白', '干净明亮，任何题材都行。'],
  'craft-green-mat': ['绿切割垫', '动手拆解、手作拼贴风。'],
  'ice-blue-lab': ['冰蓝实验室', '研究、论文、科学拆解。'],
  'wallstreet-crimson-gold': ['绯红鎏金', '金融、市场、钱的故事。'],
  'sandbox-mint-stack': ['炭灰薄荷', '商业战略、公司竞争。'],
  'pitch-neon-lime': ['霓虹青柠', 'AI 工具测评、产品评测。'],
  'walnut-studio-cyan': ['胡桃青绿', '影视、音频、器材讲解。'],
  'noir-crimson-spec': ['黑底赤红', '科学深挖、硬数字。'],
  'paper-ink-orange': ['暖纸墨橙', '随笔、故事，手作感。'],
  'grunge-vintage-sand': ['做旧羊皮纸', '历史、新旧对比。'],
  'studio-silver-noir': ['钛银', '高端产品发布。'],
  'cobalt-course': ['钴蓝', '课程、教程、教学。'],
  'terracotta-desk-grid': ['陶土桌面', '计划、手账、日常流程。'],
};
for (const s of STYLES_16) { const z = STYLE_ZH[s.id]; if (z) { s.zh = z[0]; s.chanZh = z[1]; } }

export const PRIMARY_4_STYLES = ['black-grid-white', 'pure-bw', 'dark-yellow-grid', 'frosted-white'];

export const themes = Object.fromEntries(STYLES_16.map(s => [s.id, s]));

export const STYLE_ALIASES = {
  'white-yellow': 'frosted-white',
  'charcoal-lime': 'pitch-neon-lime',
  'midnight-ice': 'black-grid-white',
  'paper-orange': 'paper-ink-orange',
};

export function resolveStyleId(style = 'black-grid-white') {
  const mapped = STYLE_ALIASES[style] || style;
  if (!themes[mapped]) {
    throw new Error(`Unknown style "${style}". Valid 16 styles: ${STYLES_16.map(s => s.id).join(', ')}`);
  }
  return mapped;
}

export function assertStyle(style) {
  resolveStyleId(style);
}

export const darkStyles = new Set(STYLES_16.filter(s => s.mode === 'dark').map(s => s.id));
export const mixedStyles = new Set(STYLES_16.filter(s => s.mode === 'mixed').map(s => s.id));

export const aspects = {
  '16:9': [1920, 1080],
  '9:16': [1080, 1920],
  '4:3': [1440, 1080],
  '3:4': [1080, 1440],
};

export const resolutions = { '720p': 2 / 3, '1080p': 1, '2k': 4 / 3, '4k': 2 };

// Subtitle-safe zones in design pixels: the bottom band stays clear so platform subtitles never cover the graphics.
export const safeAreas = {
  '16:9': { top: 68, bottom: 168, side: 80 },
  '4:3':  { top: 68, bottom: 168, side: 64 },
  '9:16': { top: 168, bottom: 380, side: 56 },
  '3:4':  { top: 100, bottom: 260, side: 56 },
};

const stack = (primary, fallback) => [...new Set([primary, ...fallback])].map(f => `"${f}"`).join(',');

export function styleVarsBlock(s) {
  const canvasBg = s.bgImage && s.bgImage !== 'none' ? `${s.bgImage}, ${s.bg}` : s.bg;
  return [
    `--bg:${s.bg}`,
    `--bg-image:${s.bgImage || 'none'}`,
    `--bg-size:${s.bgSize || 'auto'}`,
    `--canvas-bg:${canvasBg}`,
    `--noise-opacity:${s.hasNoise ? '0.55' : '0'}`,
    `--surface:${s.surface}`,
    `--surface-2:${s.surface2}`,
    `--ink:${s.ink}`,
    `--canvas-ink:${s.canvasInk}`,
    `--muted:${s.muted}`,
    `--accent:${s.accent}`,
    `--accent-2:${s.accent2}`,
    `--accent-ink:${s.accentInk}`,
    `--pos:${s.pos}`,
    `--neg:${s.neg}`,
    `--warn:${s.warn}`,
    `--rule:${s.rule}`,
    `--border:${s.border}`,
    `--radius:${s.radius}`,
    `--shadow:${s.shadow}`,
    `--glass:${s.glass}`,
    `--glass-strong:${s['glass-strong']}`,
    `--glass-border:${s['glass-border']}`,
    `--glass-edge:${s['glass-edge']}`,
    `--glass-hi:${s['glass-hi']}`,
    `--glass-shadow:${s['glass-shadow']}`,
    `--grid:${s.grid}`,
    `--grid-major:${s['grid-major']}`,
    `--blur:${s.blur}`,
  ].join(';');
}

export function themeCSS(style = 'black-grid-white', overrides = {}, { cjkFallback = [], width = 1920, height = 1080, scale = 1 } = {}) {
  const id = resolveStyleId(style);
  const s = { ...themes[id], ...overrides };
  const W = Math.round(width * scale);
  const H = Math.round(height * scale);
  const fontPrimary = s.font || 'Inter';
  // Upright Inter for body text. Smiley Sans is never a fallback here; the builder adds it for .display only.
  const cjk = cjkFallback.length ? cjkFallback.filter(f => f !== 'Smiley Sans') : ['PingFang SC', 'Noto Sans SC'];
  if (!cjk.includes('Noto Sans SC')) cjk.push('Noto Sans SC');
  return `
:root{${styleVarsBlock(s)};--font:${stack(fontPrimary, cjk)};--display:${stack(s.displayFont || 'Inter', cjk)};--mono:${stack(s.monoFont || 'IBM Plex Mono', cjk)};--W:${width}px;--H:${height}px;}
*{box-sizing:border-box;margin:0;padding:0;}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:var(--bg);color:var(--canvas-ink);font-family:var(--font),-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;}
:where(#cm-content) :where(h1,h2,h3,h4,h5,p,div,span,li,strong,em){text-wrap:pretty;line-break:strict;}
#composition{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:var(--bg);}
#cm-stage{position:absolute;left:0;top:0;width:${width}px;height:${height}px;overflow:hidden;container-type:inline-size;}
#cm-backdrop{position:absolute;inset:0;overflow:hidden;background-color:var(--bg);background-image:var(--bg-image);background-size:var(--bg-size);}
#cm-backdrop::after{content:"";position:absolute;inset:0;background-image:${noiseDataUri};background-size:180px 180px;opacity:var(--noise-opacity,0);pointer-events:none;mix-blend-mode:overlay;}
#cm-content{position:absolute;inset:0;color:var(--canvas-ink);}
.mono{font-family:var(--mono),monospace;font-variant-numeric:tabular-nums;}
.display{font-family:var(--display),var(--font),sans-serif;font-weight:800;letter-spacing:-0.025em;font-variant-numeric:tabular-nums;}
.eyebrow{font:700 20px/1.25 var(--mono),monospace;text-transform:uppercase;letter-spacing:0.10em;color:var(--accent);}
.muted{color:var(--muted);}
.accent{color:var(--accent);}
.card,.bm-card{background:var(--surface);color:var(--ink);border:var(--border);border-radius:var(--radius);box-shadow:var(--shadow);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));}
.glass{background:linear-gradient(180deg,var(--glass-strong),var(--glass));-webkit-backdrop-filter:blur(var(--blur)) saturate(145%);backdrop-filter:blur(var(--blur)) saturate(145%);border:1.5px solid var(--glass-border);border-radius:var(--radius);color:var(--ink);box-shadow:inset 0 1.5px 0 var(--glass-hi),0 0 0 1px var(--glass-edge),var(--glass-shadow);}
.accent-panel{background:var(--accent);color:var(--accent-ink);}
.rule{height:1.5px;background:var(--rule);}
svg{overflow:visible;}
`;
}

export function allStylesCSSRules() {
  return STYLES_16.map(s => `[data-style="${s.id}"]{${styleVarsBlock(s)};}`).join('\n');
}

export function backdropHTML() { return '<div id="cm-backdrop" aria-hidden="true"></div>'; }
export function backdropJS() { return ''; }
