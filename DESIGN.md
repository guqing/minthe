# Minthe Design System

**Minthe** 的设计系统实现。行为层是 Base UI 1.9.0；样式层是 Tailwind CSS v4 + 语义 token。公开 token 名称采用 shadcn 约定，原始 scale 只作为内部实现。


## 标志

标志是 Minthe 的双叶徽记，来自 Minthe 矢量包（`minthe-leaf-light.svg` / `minthe-leaf-dark.svg` / `minthe-logo-construction.svg`）：两片宽阔的薄荷叶沿中缝相接，左叶为翠绿渐变，右叶更亮，深色界面使用发光薄荷渐变。

- 原始画布：`viewBox="110 290 620 450"`；叶形包围盒为 `x 148..687`、`y 340..681`（约 24 × 16 比例）。
- 叶形路径：
  - 左叶 `M164 340 H181 C294 340 382 397 414 480 C430 521 418 577 418 681 H340 C229 681 164 610 151 520 C148 501 148 476 148 455 V357 C148 347 154 340 164 340 Z`
  - 右叶 `M414 480 C446 397 534 340 647 340 H671 C681 340 687 347 687 357 V455 C687 476 687 501 684 520 C671 610 606 681 495 681 H418 C418 577 398 521 414 480 Z`
- 一片叶约 16px 高、两片合计 24px 宽；45° 辅助线、`r 12px` 外角、`r 8.6px` 叶脉半径与 `1.7px` 中缝构成构造标注。
- 标志资源：
  - `apps/docs/public/logo/light.svg`、`apps/docs/public/logo/dark.svg`：细长渐变标志，分别用于浅色与深色主题。
  - `apps/docs/public/logo.svg`：浅色主题渐变标志。
  - `apps/docs/app/icon.svg`：深绿圆角底 + 发光双叶的 favicon。
  - `apps/docs/components/minthe-mark.tsx`：站点头部标记，按 `.dark` 切换明暗版本。
  - `apps/docs/components/docs-footer.tsx`：按 24 × 16 网格、16:1 绘制的构造蓝图页脚（384 × 256px，与参考蓝图页脚同高），包含 45° 辅助线、构造圆、`r 12px` / `r 8.6px` 标注以及 `45° cuts`、`1.7px gap` 图例。

## Token 两层结构

1. **内部 scale**（`packages/theme/src/tokens.css`）：只允许 `theme.css` 引用。
2. **公开语义别名**（`packages/theme/src/theme.css`）：组件只准用这一层。

### 颜色映射

| shadcn token | Minthe 原始 token | Light | Dark |
| --- | --- | --- | --- |
| `--background` | surface-main-surface-0 | `#F9F9F9` | `#191919` |
| `--foreground` | text-main-strong | `#202020` | `#FFFFFF` |
| `--card` | surface-main-surface-1 | `#FCFCFC` | `#1F1F1F` |
| `--card-foreground` | text-main-strong | `#202020` | `#FFFFFF` |
| `--popover` | surface-main-surface-3 | `#FFFFFF` | `#2A2A2A` |
| `--popover-foreground` | text-main-strong | `#202020` | `#FFFFFF` |
| `--primary` | surface-main-inverse | `#111111` | `#FCFCFC` |
| `--primary-foreground` | text-main-on-inverse | `#FCFCFC` | `#202020` |
| `--secondary` | surface-main-surface-2 | `#FFFFFF` | `#262626` |
| `--secondary-foreground` | text-main-strong | `#202020` | `#FFFFFF` |
| `--muted` | surface-main-surface-sunken-1 | `#F0F0F0` | `#000000` |
| `--muted-foreground` | text-main-base | `#4A4A4A` | `#B3B3B3` |
| `--accent` | surface-hover-base | `#00000005` | `#FFFFFF14` |
| `--accent-foreground` | text-main-strong | `#202020` | `#FFFFFF` |
| `--destructive` | alert destructive | `#B42318` | `#FDA29B` |
| `--border` / `--input` | stroke-main-base | `#E8E8E8` | `#333333` |
| `--ring` | stroke-brand-focus | `#4CBBA5` | `#4CBBA5` |
| `--sidebar` | surface-main-surface-sunken-1 | `#F0F0F0` | `#000000` |
| `--sidebar-foreground` | text-main-strong | `#202020` | `#FFFFFF` |
| `--sidebar-accent` | surface-hover-base | `#0000000D` | `#FFFFFF14` |
| `--sidebar-accent-foreground` | text-main-strong | `#202020` | `#FFFFFF` |
| `--sidebar-border` | stroke-main-base | `#E8E8E8` | `#333333` |
| `--sidebar-ring` | stroke-brand-focus | `#4CBBA5` | `#4CBBA5` |
| `--surface-raised` | surface-main-surface-2 | `#FFFFFF` | `#262626` |
| `--surface-overlay` | surface-main-surface-3 | `#FFFFFF` | `#2E2E2E` |
| `--surface-sunken` | surface-main-surface-sunken-2 | `#E8E8E8` | `#000000` |
| `--icon` | icon-main-base | `#8D8D8D` | `#A3A3A3` |
| `--icon-muted` | icon-main-weak | `#BBBBBB` | `#737373` |
| `--icon-subtle` | icon-main-weaker | `#D9D9D9` | `#525252` |
| `--stroke-strong` | stroke-main-strong | `#A3A3A3` | `#737373` |
| `--stroke-stronger` | stroke-main-stronger | `#737373` | `#525252` |
| `--brand` | surface-brand-base | `#4CBBA5` | `#4CBBA5` |
| `--brand-foreground` | text-main-on-brand | `#0B0B0B` | `#0B0B0B` |
| `--success` / `--warning` / `--info` | alert 四组 | 生成 | 生成 |
| `--selection` | surface-selection | brand 混色 | brand 混色 |

- 暗色 rung 按 12 步亮度目标推导，再用 `apps/parity` 的暗色基线校验。
- 不允许组件直接写 hex；新增颜色先加 token，再加别名。

## 字体

Inter + Paper Mono（`@fontsource-variable`）。

| 类 | Minthe token | 尺寸/行高 | 字重 |
| --- | --- | --- | --- |
| `text-title` | text-h1 | 32/44 | 600 |
| `text-heading` | text-h2 | 24/32 | 600 |
| `text-subheading` | text-h3 | 18/28 | 600 |
| `text-heading-sm` | text-h4 | 16/24 | 600 |
| `text-body-lg-strong` | text-15-bold | 15/24 | 500 |
| `text-body-lg` | text-15-regular | 15/24 | 400 |
| `text-label` | text-14-bold | 14/20 | 500 |
| `text-body` | text-14-regular | 14/20 | 400 |
| `text-meta` | text-13-bold | 13/20 | 500 |
| `text-meta-sm` | text-13-regular | 13/20 | 400 |
| `text-code` | text-14-mono | 14/20 | 500 mono |
| `text-code-sm` | text-13-mono | 13/20 | 500 mono |

不要在组件上再叠 `font-medium` / `font-semibold`；每个类已经带字重。

## 圆角与阴影

- `--radius: 6px`；`--radius-sm: 4px`（徽章、目录行、小零件）；`--radius-md: 6px`（按钮、输入、选择器）；`--radius-lg: 8px`（卡片、弹层）；`--radius-xl: 10px`（对话框、抽屉、表格容器）。
- 阴影用 `shadow-weak` / `base` / `strong` / `stronger` / `toast`，由 `--shadow-part-layer-1..4`、`--shadow-part-border`、`--shadow-part-inset` 组合；暗色只换 part，不写 `dark:` 变体。
- 焦点环固定 `1px #4CBBA5` 内环 + `2px #C8F4E9` 外环。

## 组件 API

- 复合组件用 shadcn 扁平导出：`Dialog`、`DialogTrigger`、`DialogContent`、`DialogTitle`、`DialogDescription`、`DialogClose`。
- 换元素用 Base UI 的 `render` prop；`render` 不是 `<button>` 时加 `nativeButton={false}`。
- 每个 part 带 `data-slot`；需要组件级选择器时加 `data-component`，不覆盖 `data-slot`。
- `className` 只接受布局类；视觉重设走 `variant` / `size` / `surface` / `shape` / `active` / `loading`。
- 受控/非受控原样透传；`eventDetails`（`reason`、`event`、`cancel()`）不退化。
- `"use client"` 只加在带状态或事件回调的组件上；静态内容保持 Server Component 可用。
- RTL 用 Base UI 的 `DirectionProvider`；`dir="rtl"` 与 `data-minthe-theme` 一起工作。

## Base UI 覆盖

| Minthe | Base UI | 说明 |
| --- | --- | --- |
| Button | `button` | 单 part；`render` 换元素 |
| Input / Field / Label | `input` / `field` / `fieldset` | Field 用 `Field.Label`、`Field.Description`、`Field.Error` |
| Textarea | 无 | 原生 `<textarea>` + Field |
| Checkbox / Radio / Switch | `checkbox` / `radio-group` / `switch` | 原样包装 |
| Select / Combobox | `select` / `combobox` | shadcn 扁平 parts |
| Command | `autocomplete` | 过滤 + 分组 |
| Menu / Context menu | `menu` / `context-menu` | 行内间距交给容器 |
| Dialog / Alert dialog / Drawer | `dialog` / `alert-dialog` / `drawer` | Dialog 用 `Dialog.Popup` 承载 `DialogContent` |
| Popover / Tooltip / Preview card | `popover` / `tooltip` / `preview-card` | Tooltip 共享延迟用 Provider |
| Tabs / Accordion / Collapsible | 对应 entry | 原样包装 |
| Tree | 无 | `Collapsible` + `Button` + roving tabindex 自建 |
| Toast | `toast` | `Toast.Provider` 挂一次 |
| Toggle / Toggle group / Toolbar | 对应 entry | Segmented control 用 Toggle Group |
| Number input / OTP input | `number-field` / `otp-field` | 原样包装 |
| Progress / Meter / Slider | 对应 entry | 原样包装 |
| Pagination / Scroll area / Separator | 无 / `scroll-area` / `separator` | Pagination 用 Button + 语义 `<nav>` |
| Date picker / Date range picker | 无 | `@internationalized/date` + 自建网格 + Popover |
| Color picker | 无 | 原生 `<input type="color">` + Popover + hex 规范化 |
| Avatar | `avatar` | 方形 16–48px，`Avatar.Group` |
| Alert / Card / Link / List / Quote / Highlight / Frame / Image / Embed / Steps / Changelog / API field / Docs table / Skeleton / Spinner / Conditional content / Middle truncation / Color palette | 无 | 语义 HTML + token |
| Chart | 无 | 自己画 SVG，不引 chart 库 |
| Code block | 无 | `shiki` + 复制/换行/行标记/折叠/Tabs/语言选择 |
| Formula / Mermaid / Video / Prompt | 无 | 懒加载；Prompt 是组合块 |

## Definition of Done

1. 源码 + 变体 + 类型 + `data-slot` / 状态属性。
2. registry item 能 `shadcn build` 并在 fixture 安装。
3. docs 页：预览、Anatomy、Props、示例、className 合同、无障碍说明。
4. 交互单测 + 必要的视觉基线。
5. axe 无严重问题；键盘可达；焦点环正确。
6. Changeset 记录；`manifest.json` 更新。
