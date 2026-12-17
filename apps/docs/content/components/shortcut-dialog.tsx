import {
  ShortcutDialogDemo,
  ShortcutDialogOpenDemo,
} from "@/components/examples/shortcut-dialog-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "shortcut-dialog",
  title: "Shortcut dialog",
  description:
    "键盘快捷键对话框，基于 Dialog 和 Kbd：按 General、Sidebar、Editor、Formatting 分组，支持搜索标签或按键，页面里按 ? 可直接打开。",
  group: "Blocks",
  examples: [
    {
      id: "default",
      title: "Shortcut reference",
      description: "点击按钮或按 ? 打开；搜索框会同时匹配快捷键名称和按键组合。",
      render: <ShortcutDialogDemo />,
      code: `<ShortcutDialog
  trigger={<Button variant="secondary" size="base">Keyboard shortcuts</Button>}
/>`,
    },
    {
      id: "open",
      title: "Open preview",
      description: "defaultOpen 用于文档预览或截图；enableShortcut={false} 可以关闭全局 ? 监听。",
      render: <ShortcutDialogOpenDemo />,
      code: `<ShortcutDialog
  defaultOpen
  enableShortcut={false}
  title="Keyboard shortcuts"
  description="Search across General, Sidebar, Editor, and Formatting."
/>`,
    },
  ],
  anatomy: `<ShortcutDialog
  trigger={<Button variant="secondary" size="base">Keyboard shortcuts</Button>}
  sections={defaultShortcutSections}
  placeholder="Search shortcuts"
/>`,
  props: [
    {
      part: "ShortcutDialog",
      props: [
        {
          name: "open / defaultOpen / onOpenChange",
          type: "boolean / boolean / (open: boolean) => void",
          description: "受控或非受控的对话框开关状态。",
        },
        {
          name: "trigger",
          type: "ReactElement",
          description: "可选触发器，通常传 Button。",
        },
        {
          name: "sections",
          type: "ShortcutSection[]",
          description:
            "快捷键分组。每组包含 id、title 和 rows；每行包含 label 和 keys 字符串数组。",
        },
        {
          name: "title / description",
          type: "string",
          description: "对话框标题和说明。",
        },
        {
          name: "placeholder / searchLabel / emptyLabel",
          type: "string",
          description: "搜索框占位、aria-label 和空状态文案。",
        },
        {
          name: "enableShortcut",
          type: "boolean",
          default: "true",
          description: "在非输入元素上按 ? 打开对话框。",
        },
      ],
    },
  ],
  keys: [
    { keys: "?", action: "在页面非输入区域按 ? 打开快捷键对话框" },
    { keys: "Tab", action: "在关闭按钮、搜索框和对话框控件间移动焦点" },
    { keys: "Esc", action: "关闭对话框并归还焦点" },
  ],
  stylingHooks: [
    { name: 'data-slot="shortcut-list"', description: "可滚动的快捷键列表。" },
    { name: 'data-slot="shortcut-row"', description: "单条快捷键行，左侧标签右侧 KbdGroup。" },
    { name: 'data-slot="kbd-group"', description: "按键组合容器。" },
    { name: 'aria-labelledby="shortcut-section-*"', description: "分组标题关联。" },
  ],
  classNameContract: [
    {
      part: "ShortcutDialog",
      accepts: "top, width, max-width, max-height, margin",
      guidance:
        "只改对话框位置和尺寸；头部、搜索框、分组行、滚动区域和圆角由组件决定。",
    },
  ],
  accessibility: [
    "DialogTitle 和 DialogDescription 提供对话框名称和说明；右上角关闭按钮带 aria-label=\"Close\"。",
    "每个分组是带 aria-labelledby 的 section，标题使用 h3；每行用 KbdGroup 展示独立按键。",
    "搜索框有明确 aria-label，输入时实时过滤分组和行，空结果给出文本提示。",
    "全局 ? 监听会忽略输入框、文本域、下拉和 contentEditable，避免干扰写作。",
  ],
  gotchas: [
    "按 ? 打开时如果焦点在输入框里不会触发，这是有意避免与输入问号冲突。",
    "keys 是字符串数组，每个元素渲染成一个独立 Kbd；多键组合请拆成多个元素。",
    "默认 16 条编辑器快捷键较多，对话框内部滚动，外部不用再包一层滚动容器。",
  ],
  patterns: [
    {
      title: "Search by key",
      description: "输入 ⌘ K 会匹配包含这两个按键的快捷键行；输入 section 标题会保留整组。",
      code: `<ShortcutDialog
  sections={[
    {
      id: "formatting",
      title: "Formatting",
      rows: [
        { label: "Bold", keys: ["⌘", "B"] },
        { label: "Inline code", keys: ["⌘", "E"] },
      ],
    },
  ]}
/>`,
    },
  ],
})
