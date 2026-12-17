import { FileTreeDefaultDemo } from "@/components/examples/file-tree/default"
import { FileTreeCollapsedDemo } from "@/components/examples/file-tree/collapsed"
import { FileTreeCustomChromeDemo } from "@/components/examples/file-tree/custom-chrome"
import { FileTreeRowHoverActionsDemo } from "@/components/examples/file-tree/row-hover-actions"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "file-tree",
  title: "File tree",
  description:
    "280px 可收起写作侧栏，基于 Collapsible 和 Button：32px 目录行、4px 圆角、悬停和选中使用语义 token，文件夹默认展开。",
  group: "Blocks",
  examples: [
    {
      id: "default",
      title: "Page sidebar",
      description:
        "文件夹默认展开；悬停时显示添加和更多操作，头部按钮收起侧栏后保留 40px 的展开把手。画布反馈选中页、新增页和侧栏状态。",
      render: <FileTreeDefaultDemo />,
      code: exampleSources["file-tree/default"],
    },
    {
      id: "collapsed",
      title: "Collapsed by default",
      description:
        "defaultOpen={false} 时只显示展开把手，点击后恢复完整的 280px 侧栏；defaultSelectedId 保留初始选中项。",
      render: <FileTreeCollapsedDemo />,
      code: exampleSources["file-tree/collapsed"],
    },
    {
      id: "custom-chrome",
      title: "Custom header and footer",
      description:
        "title、footer 和 item 的 edited / disabled 标记可组合出页面元数据；行内动作通过 onAdd / onMore 回传。",
      render: <FileTreeCustomChromeDemo />,
      code: exampleSources["file-tree/custom-chrome"],
    },
  ],
  anatomy: `<FileTree
  title="Pages"
  items={[
    {
      id: "getting-started",
      label: "Getting Started",
      children: [
        { id: "introduction", label: "Introduction" },
        { id: "quickstart", label: "Quickstart" },
      ],
    },
  ]}
  selectedId={selectedId}
  onSelect={(item) => setSelectedId(item.id)}
  onAdd={addPage}
  onMore={openRowMenu}
/>`,
  props: [
    {
      part: "FileTree",
      props: [
        {
          name: "items",
          type: "FileTreeItem[]",
          description:
            "目录数据。每项包含 id、label，可选 icon、href、children、defaultOpen、edited、disabled。",
        },
        {
          name: "selectedId / defaultSelectedId / onSelect",
          type: "string / string / (item: FileTreeItem) => void",
          description: "当前选中项；onSelect 返回原始 FileTreeItem。",
        },
        {
          name: "expandedIds / defaultExpandedIds / onExpandedChange",
          type: "string[] / string[] / (ids: string[]) => void",
          description:
            "受控或非受控的文件夹展开状态。未指定时，带 children 的文件夹默认展开。",
        },
        {
          name: "open / defaultOpen / onOpenChange",
          type: "boolean / boolean / (open: boolean) => void",
          description: "侧栏收起状态；默认 true，收起后显示展开把手。",
        },
        {
          name: "onAdd / onMore",
          type: "(item?: FileTreeItem) => void / (item: FileTreeItem) => void",
          description:
            "头部添加按钮调用 onAdd()；文件夹行的添加按钮调用 onAdd(item)；行的更多按钮调用 onMore(item)。",
        },
        {
          name: "title / headerActions / footer",
          type: "ReactNode",
          description: "头部标题、额外头部动作和底部插槽。",
        },
        {
          name: "ariaLabel / className",
          type: "string / string",
          description:
            "aside 与树的可访问名称；className 只接受布局类，例如 height、margin、shrink。",
        },
      ],
    },
  ],
  keys: [
    { keys: "ArrowUp / ArrowDown", action: "在目录行之间移动焦点" },
    { keys: "Home / End", action: "跳到第一行或最后一行" },
    { keys: "ArrowRight / ArrowLeft", action: "展开或收起当前文件夹" },
    { keys: "Enter / Space", action: "选择目录项或切换文件夹" },
  ],
  stylingHooks: [
    { name: 'data-slot="file-tree"', description: "侧栏根元素；展开时 w-70（280px）。" },
    {
      name: 'data-state="open" / data-collapsed',
      description: "展开与收起状态。",
    },
    {
      name: 'data-slot="file-tree-list"',
      description: "目录滚动容器，也是收起按钮 aria-controls 指向的元素。",
    },
    { name: 'data-slot="tree"', description: '目录树列表，role="tree"。' },
    { name: "data-tree-row", description: "32px 目录行，悬停显示行内动作。" },
    {
      name: 'data-slot="file-tree-row-actions"',
      description: "行内动作容器，与行触发器同级。",
    },
    {
      name: 'data-slot="file-tree-footer"',
      description: "底部固定插槽（传入 footer 时）。",
    },
  ],
  classNameContract: [
    {
      part: "FileTree",
      accepts: "height, position, margin, shrink, overflow",
      guidance:
        "只改容器布局。侧栏展开宽度固定 w-70（280px），收起宽度 w-10（40px），颜色和内边距由组件决定。",
    },
  ],
  accessibility: [
    "侧栏是带 aria-label 的 aside，内部目录树暴露 role=\"tree\" 和 roving tabindex。",
    "收起和展开按钮有独立 aria-label；收起按钮通过 aria-controls 关联目录列表容器，展开把手在收起状态不引用已卸载的容器。",
    "目录行的添加和更多动作都是与行触发器同级的独立 Button，有基于页面名称的 aria-label，可通过 Tab 和 Enter 操作，且嵌套在行触发器之外。",
    "行触发器使用 roving tabindex；没有选中项时第一行可 Tab 聚焦，方向键在目录行之间移动。",
    "行高固定 32px、圆角 4px，悬停和选中都使用 bg-accent 语义 token。",
  ],
  gotchas: [
    "行内动作渲染为行触发器旁边的独立按钮，不嵌套在行按钮内部；它们默认透明度为 0，悬停或 focus-within 时显示，但始终可键盘聚焦。",
    "收起侧栏时目录列表不渲染，但组件实例保留内部展开和选中状态，重新展开后会继续沿用；需要从外部控制或跨挂载保留时请受控传入 expandedIds 和 selectedId。",
    "默认把有 children 的文件夹设为 defaultOpen，需要默认收起的文件夹显式传 defaultOpen: false。",
  ],
  patterns: [
    {
      title: "Row hover actions",
      description:
        "只在需要时传 onAdd / onMore；组件会在悬停或 focus-within 时显示动作区，并把动作反馈交回给外部。",
      render: <FileTreeRowHoverActionsDemo />,
      code: exampleSources["file-tree/row-hover-actions"],
    },
  ],
})
