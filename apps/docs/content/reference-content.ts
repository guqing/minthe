export const introductionDescription =
  "Minthe is the Mintlify Mentha design system for shadcn: the React components, tokens, and guidelines that power Minthe apps and docs."

export const installDescription =
  "The shadcn registry, one CSS import, and a few lines in your root layout."

export const howItWorksDescription =
  "Layout stays yours, the brand comes from a theme, agents follow the same rules, and you ship only what you import."

export const componentsIndexDescription =
  "按分类浏览全部 Minthe 组件。每个组件页都有交互 playground、示例、Props 卡片和 className 合同。"

export const forAgentsDescription =
  "Minthe provides repository rules, a lint preset, and plain-Markdown docs, so an agent builds UI by the same rules you do."

export const changelogDescription =
  "Minthe 从 Phase 0 到 Phase 4 和 docs platform 的阶段里程碑：token 基础、核心控件、浮层与选择器、内容与媒体组件、registry 与工具链、agent 文档。"

export const registryDescription =
  "Minthe 通过 shadcn registry 分发。消费方只安装用到的组件；源码落在自己的 components/ui 和 lib 里。"

export type AgentLintRule = {
  name: string
  catches: string
}

export const agentsFileRules = [
  "组件源码在 packages/ui/src/components/ui，组合块在 packages/ui/src/components/blocks；不要在其他目录手写组件副本。",
  "只在 packages/ui 里 import @base-ui/react；apps/docs 和消费方只通过 @minthe/ui/* 使用组件。",
  "颜色、圆角、阴影、字号只使用 packages/theme/src/theme.css 暴露的语义 token；不要写 hex，也不要直接引用 --surface-main-*、--text-main-*、--icon-main-*、--stroke-main-*。",
  "复合组件用 shadcn 扁平导出（Dialog、DialogTrigger、DialogContent、DialogTitle、DialogClose），不暴露 .Root / .Item。",
  "换元素用 Base UI 的 render prop，不用 asChild；render 不是 <button> 时加 nativeButton={false}。",
  "每个 part 带 data-slot；需要组件级选择器时加 data-component，不要覆盖 data-slot。",
  "className 只接受布局类（宽度、margin、position、grid、scroll-mt-*、cursor-*）。视觉重设必须走 variant / size / surface 等 prop。",
  "新增组件前先读 DESIGN.md 的 token 和 API 约定；新增 token 先改 tokens.css，再加语义别名。",
  "每个组件都要有 registry item、docs 页、交互测试和 axe 检查；参考 DESIGN.md 的 Definition of Done。",
  "不引入 Radix、@ui-sdk/react 或第二套 headless 库。ui-sdk 只作为未来评估。",
]

export const agentLintRules: AgentLintRule[] = [
  {
    name: "minthe/no-restyle",
    catches:
      "Minthe 组件的 className 只允许布局类；颜色、圆角、阴影、字号等视觉样式走 variant / size / surface / shape 等 prop。可用 allow 选项放行少量例外。",
  },
  {
    name: "minthe/icon-button-needs-label",
    catches:
      "只有图标、没有文字的 Button 必须提供 aria-label 或 aria-labelledby。",
  },
  {
    name: "minthe/no-onclick-navigation",
    catches:
      "Button 的 onClick 只做 router.push / router.replace / location / navigate 导航时，应改用 render 渲染链接并传 nativeButton={false}。",
  },
  {
    name: "minthe/no-loading-and-disabled",
    catches:
      "不要在同一个 Button 上同时传 loading 和 disabled；loading 已经阻止点击并保留焦点。",
  },
  {
    name: "minthe/no-list-child-spacing",
    catches:
      "不要在 MenuItem、SelectItem、ComboboxItem、ContextMenuItem、AlertDialogAction、AlertDialogCancel 的子元素上加 margin；会破坏行对齐。",
  },
]

export const eslintFlatConfig = `import minthe from "@minthe/eslint-plugin"

export default [
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { minthe },
    rules: {
      "minthe/no-restyle": "error",
      "minthe/icon-button-needs-label": "error",
      "minthe/no-onclick-navigation": "error",
      "minthe/no-loading-and-disabled": "error",
      "minthe/no-list-child-spacing": "error",
    },
  },
]`

export const eslintRestyleAllowConfig = `import minthe from "@minthe/eslint-plugin"

export default [
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { minthe },
    rules: {
      "minthe/no-restyle": ["error", { allow: ["max-w-prose"] }],
    },
  },
]`

export type AgentDocEndpoint = {
  path: string
  description: string
}

export const agentDocEndpoints: AgentDocEndpoint[] = [
  {
    path: "/llms.txt",
    description:
      "Index of every page as Markdown, grouped into Get started, Foundations, and Components, with a one-line description per URL.",
  },
  {
    path: "/llms-full.txt",
    description:
      "Every Get started, Foundations, and component page in one Markdown file, ready to paste into an agent.",
  },
  {
    path: "/docs/components/<slug>.md",
    description:
      "A component page as Markdown: install command, Examples, Anatomy, Props, keyboard, styling hooks, className contract, and accessibility notes.",
  },
  {
    path: "/docs/foundations/<slug>.md",
    description:
      "A foundation page as Markdown: color, typography, radius, shadows, and the other Minthe foundations.",
  },
  {
    path: "/docs/get-started/install.md",
    description: "Install steps, code snippets, pitfalls, and root layout parts.",
  },
  {
    path: "/docs/get-started/how-it-works.md",
    description: "How layout, theming, agents, and imports fit together.",
  },
  {
    path: "/docs/get-started/for-agents.md",
    description: "This page as Markdown.",
  },
]

export type ChangelogEntryData = {
  version: string
  dateTime: string
  dateLabel: string
  title: string
  body: string[]
}

export const changelogEntries: ChangelogEntryData[] = [
  {
    version: "Docs platform",
    dateTime: "2026-12-17",
    dateLabel: "2026-12-17",
    title: "Agent-ready docs platform",
    body: [
      "新增 /llms.txt、/llms-full.txt 和 /docs/components/<slug>.md，让 agent 可以直接读取页面 Markdown、Props 表格和安装命令。",
      "新增 For agents 和 Changelog 页面；registry 页面补充 item 分组和计数。",
      "文档侧栏在 Getting started 下加入 For agents 和 Changelog，foundation 页面补齐上一页/下一页导航。",
    ],
  },
  {
    version: "Phase 4",
    dateTime: "2026-12-17",
    dateLabel: "2026-12-17",
    title: "Registry, tooling and lint rules",
    body: [
      "shadcn registry 合并 theme、lib、ui 条目，共 63 个 item，并生成 public/r 供消费方安装。",
      "新增 @minthe/eslint-plugin 的 5 条规则：no-restyle、icon-button-needs-label、no-onclick-navigation、no-loading-and-disabled、no-list-child-spacing。",
      "新增对比度校验的 theme generator、blocks 导出路径，以及交互测试和 axe 检查。",
    ],
  },
  {
    version: "Phase 3",
    dateTime: "2026-12-17",
    dateLabel: "2026-12-17",
    title: "Content, navigation and media components",
    body: [
      "补齐内容组件：Alert、Card、Avatar、Highlight、Quote、Conditional content、Frame、Image、Embed、Steps、Changelog、Color palette、API field 和 Docs table。",
      "补齐导航与数据组件：Accordion、Collapsible、Link、List、Pagination、Table 和 Middle truncation。",
      "新增媒体与写作组件：Chart、Code block、Formula、Mermaid、Video 和 Prompt，懒加载重型依赖。",
    ],
  },
  {
    version: "Phase 2",
    dateTime: "2026-12-17",
    dateLabel: "2026-12-17",
    title: "Overlays and pickers",
    body: [
      "基于 Base UI 实现 Select、Combobox、Menu、Context menu、Alert dialog 和 Drawer。",
      "新增 Toast、Number input、OTP input、Color picker、Date picker 和 Date range picker。",
      "浮层统一使用 Mentha 阴影、焦点环和 flat shadcn parts，并保留 eventDetails。",
    ],
  },
  {
    version: "Phase 1",
    dateTime: "2026-12-17",
    dateLabel: "2026-12-17",
    title: "Core primitives and form controls",
    body: [
      "实现 Button、Badge、Kbd、Input、Textarea、Field、Label、Checkbox、Radio、Switch、Segmented control、Spinner、Skeleton、Separator 和 Scroll area。",
      "提供 Dialog、Popover、Tooltip、Tabs、Tree 和 Command 等基础交互组件，以及按钮 loading 状态。",
      "搭建 Mentha 风格 docs shell、组件预览和 rich component docs。",
    ],
  },
  {
    version: "Phase 0",
    dateTime: "2026-12-17",
    dateLabel: "2026-12-17",
    title: "Design system foundation",
    body: [
      "建立 Mentha 原始 scale 与 shadcn 语义 token 的两层结构，覆盖 light/dark 颜色、圆角、阴影、Inter 和 Paper Mono 字体。",
      "确定 Base UI 行为层、Tailwind CSS v4 样式层和 className 只做布局的约定。",
      "写入 AGENTS.md、DESIGN.md 和基础 docs 结构，作为后续组件的 Definition of Done。",
    ],
  },
]
