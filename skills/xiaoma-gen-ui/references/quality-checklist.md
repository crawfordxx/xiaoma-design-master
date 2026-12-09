# 网站交付前检查清单

和 SKILL.md Step 7 的打分循环配合用：先过硬指标，再按下面逐项过，最后才打分。每项写"✓ / 修了 / 可接受（理由）"。

## 1. 视觉与标识

- [ ] 唯一强调色；第二饱和色只做小高亮；紫 / 紫罗兰 / 靛蓝不出现在任何角色（含标签、渐变、glow、两套主题）
- [ ] 签名元素齐全（你定的那几个：比如网格纸约 9.5°、剪影人像、海报 2:3 直角、某条色带）且每页可见
- [ ] 字阶上限：hero 以下标题不超过 hero 的 56px / 68px / 96px（按你选的契约）；双色调标题每页 ≤ 2 次
- [ ] 首页布局族 ≥ 8 种且相邻不同；没有连续三个图文分栏
- [ ] eyebrow 克制：不在每段标题上方堆 eyebrow；公告 pill 至多一个
- [ ] 正文对比度 ≥ 4.5:1（大字 ≥ 3:1），两套主题都过；行宽 58–75ch
- [ ] 圆角 / 阴影 / 边框各只有一组尺度；阴影带底色调，无纯黑
- [ ] 文案具体（尺寸、材质、价格、截单时间）；没有 lorem ipsum、"Your Company"、"Acme"、"Jane Doe"；没有 em / en dash、emoji、dingbat、icon font、真实公司 logo、厂商徽章
- [ ] sticky header 滚动后加背景；当前导航 `aria-current`
- [ ] favicon、title、description、OG 反映真实品牌

## 2. 图像

- [ ] 每图一职、一实体一图；不把裁切变体当新图；不用随机照片填空
- [ ] 产品 UI 用 HTML / CSS / SVG 画，不用照片或生成截图
- [ ] 图内无文字、logo、假 UI、水印
- [ ] 裁切在 1440 / 1024 / 768 / 390 不切头、爪、商品
- [ ] 每个 `<img>` 有 alt（装饰副本为空）、width / height；首屏下 `loading="lazy"` + `decoding="async"`；首屏大图 `fetchpriority="high"`
- [ ] 抠图在目标底色上无白框；插画和摄影不互换风格

## 3. 动效（细则见 `motion-system.md`）

- [ ] 关掉 JS 内容全部可见；不滚动也看得见首屏
- [ ] hero 入场 ≤ 900ms；路由淡入并到顶，焦点到 h1
- [ ] 只动 transform / opacity（+ 手风琴 grid rows、折线 dashoffset）
- [ ] 循环动画至多一条（跑马灯 hover 暂停）；自动演示一轮即停，悬停 / 焦点 / 离屏 / 隐藏时暂停，用户点击即永久停止
- [ ] `prefers-reduced-motion` 下全部瞬时、没有隐藏内容

## 4. 路由与完整性

- [ ] 每个导航 / 卡片 / CTA / 页脚链接到达真实路由或区块；未知路由显示设计过的 404
- [ ] 页数下限：首页 + ≥ 4 顶层页 + ≥ 1 带详情的集合 + 表单页 + 隐私 / 条款 + 404；首页 ≥ 8 个 section
- [ ] 内页有独立价值；详情页有具体内容和返回路径；每页一个 h1 + 面包屑
- [ ] 数量在弹性区间内（见 `page-library.md` 第 2 节）
- [ ] 跨区块数字一致（周期、价格、客户名、issue id、示例工作区）
- [ ] 删功能时同时删了它的脚本块；脚本没有查询不存在的元素

## 5. 交互

- [ ] 每个可见控件都有作用：切换重算价格、筛选有实时计数与空态、搜索、倒计时、手风琴、注册 / 审批改状态、表单校验
- [ ] 购物（如有）：变体改价、售罄、数量、加 / 删 / 总计、免运费门槛、促销码、空单守卫、本地确认
- [ ] 表单：必填、行内错误 `aria-invalid`、loading → success，明说"未发送 / 未扣款"
- [ ] 移动菜单 / 对话框 trap 焦点、Esc 关闭、返回焦点；浏览器前进后退可用
- [ ] 复制按钮可用并 toast；主题切换覆盖所有表面并持久化

## 6. 响应式

- [ ] 检查宽度：360 / 390 / 768 / 1024 / 1440 / 1920，无横向溢出
- [ ] 手机 hero 保持结构（不拆成"标题 + 图 + 按钮"三段）；主图完整
- [ ] 触控目标 ≥ 44px；网格轨道 `minmax(0, 1fr)`；flex / grid 子项 `min-inline-size: 0`
- [ ] `100vh` 配 `100svh` / `100dvh`；字号用 `clamp()` 不裸 `vw`

## 7. 无障碍

- [ ] skip link、landmarks（header / nav / main / footer）、每页一个 h1
- [ ] 每个 label 在上、错误在下并 `aria-invalid` / `aria-describedby`，提交时焦点到第一个错误
- [ ] 自定义控件暴露 `aria-pressed` / `selected` / `expanded`、`role="tab"`，方向键可用
- [ ] icon-only 有名称；装饰 `aria-hidden`；toast 与计数 `aria-live`
- [ ] 全站 `:focus-visible` 环（2–3px，offset 2–3px），深底上反白

## 8. 性能与安全

- [ ] 单文件交付：≤ 5 MB（硬上限 8 MB），每个资源只嵌入一次，零网络请求，零控制台错误
- [ ] 框架交付：type check + build 通过；Lighthouse 移动端 Performance ≥ 90、Accessibility ≥ 95
- [ ] 无 storage 裸调用（try / catch + 内存回退）、无 `alert` / `confirm` / `prompt` / `window.open`、无原生表单提交、无顶层导航
- [ ] 按钮 `type="button"`；Enter 处理守卫输入法组合（`isComposing`）

## 9. 交付报告（必须写）

1. 路径与栈（单文件 / Next / Vite…）
2. 程序化验证了什么（校验脚本、type check、build、Lighthouse）
3. 浏览器复核了什么（宽度、点过的控件、试过的空态 / 错态、至少两轮"截图 → 批评 → 修"）
4. 哪些交互是本地模拟（表单 / 支付 / 登录）
5. 哪些图是生成的、哪些是替身、哪些事实是占位
6. 不声称已部署、已发布、已发送、已收款
