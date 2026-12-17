import { ShortcutDialogDefaultDemo } from "@/components/examples/shortcut-dialog/default"
import { ShortcutDialogOpenDemo } from "@/components/examples/shortcut-dialog/open"
import { ShortcutDialogCustomSectionsDemo } from "@/components/examples/shortcut-dialog/custom-sections"
import { ShortcutDialogSearchByKeyDemo } from "@/components/examples/shortcut-dialog/search-by-key"
import { exampleSources } from "@/components/examples/generated-sources"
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
      description:
        "点击按钮或按 ? 打开；搜索框会同时匹配快捷键名称和按键组合，状态文案反馈开关。",
      render: <ShortcutDialogDefaultDemo />,
      code: exampleSources["shortcut-dialog/default"],
    },
    {
      id: "open",
      title: "Open preview",
      description:
        "defaultOpen 用于文档预览或截图；enableShortcut={false} 关闭全局 ? 监听，关闭后仍可用触发器重新打开。",
      render: <ShortcutDialogOpenDemo />,
      code: exampleSources["shortcut-dialog/open"],
    },
    {
      id: "custom-sections",
      title: "Custom sections",
      description:
        "替换 sections、title、description、placeholder 和 emptyLabel，让对话框只列出当前工作区的快捷键。",
      render: <ShortcutDialogCustomSectionsDemo />,
      code: exampleSources["shortcut-dialog/custom-sections"],
    },
  ],
  anatomy: `<ShortcutDialog
  trigger={<Button variant="secondary" size="base">Keyboard shortcuts</Button>}
  sections={sections}
  title="Keyboard shortcuts"
  description="Search shortcuts by name or key combination."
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
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 top、max-height、margin。",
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
    {
      name: 'data-slot="shortcut-row"',
      description: "单条快捷键行，左侧标签右侧 KbdGroup。",
    },
    { name: 'data-slot="kbd-group"', description: "按键组合容器。" },
    {
      name: 'aria-labelledby="shortcut-section-*"',
      description: "分组标题关联。",
    },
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
    "搜索时如果分组标题命中会保留整组，否则按 label 和 keys 过滤行。",
    "同一页面放多个实例时只保留一个默认开启 enableShortcut，其余传 enableShortcut={false}。",
  ],
  patterns: [
    {
      title: "Search by key",
      description:
        "输入 ⌘ K 或 Shift S 会匹配包含这些按键的快捷键行；适合在快捷键较多的编辑器里按组合键查找。",
      render: <ShortcutDialogSearchByKeyDemo />,
      code: exampleSources["shortcut-dialog/search-by-key"],
    },
  ],
})
