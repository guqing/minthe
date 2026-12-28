export const introductionDescription =
  "Minthe is a shadcn-style component library for React on Base UI and Tailwind CSS v4: semantic tokens, accessible components, and docs that show every part in use."

export const installDescription =
  "One package, one line of CSS, and a few lines in your root layout."

export const howItWorksDescription =
  "Layout stays yours, the brand comes from a theme, agents follow the same rules, and you ship only what you import."

export const componentsIndexDescription =
  "Every component, with its playground, examples, props, and className contract."

export const forAgentsDescription =
  "Minthe provides agent docs served from this site and a lint plugin in the package, so an agent builds UI by the same rules you do."

export const changelogDescription =
  "Minthe 从 Phase 0 到 Phase 4 和 docs platform 的阶段里程碑：token 基础、核心控件、浮层与选择器、内容与媒体组件、registry 与工具链、文档与 ESLint 插件。"

export const registryDescription =
  "Minthe 通过 shadcn registry 分发。消费方只安装用到的组件；源码落在自己的 components/ui 和 lib 里。"

export type AgentLintRule = {
  name: string
  catches: string
}

export const agentsFileRules = [
  "Component source lives in packages/ui/src/components/ui and blocks in packages/ui/src/components/blocks. Do not hand-write copies elsewhere.",
  "Only packages/ui imports @base-ui/react. The docs app and consumers use components through @minthe-ui/ui/*.",
  "Use only the semantic tokens exposed by packages/theme/src/theme.css for color, radius, shadow, and type. Do not write hex values or reference --surface-main-*, --text-main-*, --icon-main-*, or --stroke-main-* directly.",
  "Compose components with flat shadcn exports (Dialog, DialogTrigger, DialogContent, DialogTitle, DialogClose); do not expose .Root or .Item.",
  "Change the rendered element with Base UI's render prop, not asChild. Add nativeButton={false} when render is not a <button>.",
  "Give every part a data-slot. Add data-component when a component-level selector is needed; do not override data-slot.",
  "className accepts layout classes only (width, margin, position, grid, scroll-mt-*, cursor-*). Visual changes go through variant, size, surface, and the other props.",
  "Read the token and API rules in DESIGN.md before adding a component. Add a token to tokens.css first, then add its semantic alias.",
  "Every component needs a registry item, docs page, interaction tests, and an axe check. Follow the Definition of Done in DESIGN.md.",
  "Do not add Radix, @ui-sdk/react, or a second headless library. ui-sdk is only a future evaluation.",
]

export const agentLintRules: AgentLintRule[] = [
  {
    name: "minthe/no-restyle",
    catches:
      "Minthe components accept layout classes only in className. Visual styles such as color, radius, shadow, and type go through variant, size, surface, and shape props. The allow option permits a few exceptions.",
  },
  {
    name: "minthe/icon-button-needs-label",
    catches:
      "An icon-only Button must provide aria-label or aria-labelledby.",
  },
  {
    name: "minthe/no-onclick-navigation",
    catches:
      "A Button whose onClick only navigates with router.push, router.replace, location, or navigate should render as a link with render and nativeButton={false}.",
  },
  {
    name: "minthe/no-loading-and-disabled",
    catches:
      "Do not pass loading and disabled to the same Button. loading already blocks the click and keeps focus.",
  },
  {
    name: "minthe/no-list-child-spacing",
    catches:
      "Do not put a margin on children of MenuItem, SelectItem, ComboboxItem, ContextMenuItem, AlertDialogAction, or AlertDialogCancel; it breaks row alignment.",
  },
]

export const oxlintConfig = `import { preset } from "@minthe-ui/eslint-plugin/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [preset] });`

export const eslintFlatConfig = `import minthe from "@minthe-ui/eslint-plugin"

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

export const eslintRestyleAllowConfig = `import minthe from "@minthe-ui/eslint-plugin"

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
      "新增 @minthe-ui/eslint-plugin 的 5 条规则：no-restyle、icon-button-needs-label、no-onclick-navigation、no-loading-and-disabled、no-list-child-spacing。",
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
      "浮层统一使用 Minthe 阴影、焦点环和 flat shadcn parts，并保留 eventDetails。",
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
      "搭建 Minthe 风格 docs shell、组件预览和 rich component docs。",
    ],
  },
  {
    version: "Phase 0",
    dateTime: "2026-12-17",
    dateLabel: "2026-12-17",
    title: "Design system foundation",
    body: [
      "建立 Minthe 原始 scale 与 shadcn 语义 token 的两层结构，覆盖 light/dark 颜色、圆角、阴影、Inter 和 Paper Mono 字体。",
      "确定 Base UI 行为层、Tailwind CSS v4 样式层和 className 只做布局的约定。",
      "写入 AGENTS.md、DESIGN.md 和基础 docs 结构，作为后续组件的 Definition of Done。",
    ],
  },
]
