import {
  CommandPaletteDemo,
  CommandPaletteOpenDemo,
} from "@/components/examples/command-palette-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "command-palette",
  title: "Command palette",
  description:
    "模态命令面板：用 Dialog 提供遮罩和焦点陷阱，用 Command 提供搜索输入，结果按组展示，底部和行内显示键盘提示；支持 ⌘K / Ctrl K 打开。",
  group: "Blocks",
  examples: [
    {
      id: "default",
      title: "Search pages and actions",
      description:
        "点击按钮或按 ⌘K / Ctrl K 打开；输入过滤，方向键移动，Enter 选择，Escape 关闭。",
      render: <CommandPaletteDemo />,
      code: `<CommandPalette
  trigger={<Button variant="secondary" size="base">Open command palette</Button>}
  commands={commands}
  onSelect={(command) => runCommand(command)}
/>`,
    },
    {
      id: "controlled",
      title: "Controlled open state",
      description: "通过 open 和 onOpenChange 接管开关状态，适合由顶栏 Search 按钮或外部快捷键触发。",
      render: <CommandPaletteOpenDemo />,
      code: `<CommandPalette
  open={open}
  onOpenChange={setOpen}
  commands={commands}
  enableShortcut={false}
/>`,
    },
  ],
  anatomy: `<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent showCloseButton={false}>
    <DialogTitle className="sr-only">Command palette</DialogTitle>
    <Command items={[]} open={false} placeholder="Search pages or actions" />
    <div role="listbox" aria-label="Commands">
      <div role="group" aria-label="Pages">...</div>
      <div role="group" aria-label="Actions">...</div>
    </div>
  </DialogContent>
</Dialog>`,
  props: [
    {
      part: "CommandPalette",
      props: [
        {
          name: "open / defaultOpen / onOpenChange",
          type: "boolean / boolean / (open: boolean) => void",
          description: "受控或非受控的模态开关状态。",
        },
        {
          name: "trigger",
          type: "ReactElement",
          description: "可选触发器，通常传 Button；DialogTrigger 会用 render 合并。",
        },
        {
          name: "commands",
          type: "CommandPaletteCommand[]",
          description:
            "命令列表。每项包含 id、label、group，可选 icon、shortcut、keywords 和 onSelect。",
        },
        {
          name: "onSelect",
          type: "(command: CommandPaletteCommand) => void",
          description: "选中命令时触发，随后关闭面板。",
        },
        {
          name: "placeholder / emptyLabel / title / description",
          type: "string",
          description: "搜索框占位、空状态文案和仅供读屏使用的对话框标题说明。",
        },
        {
          name: "enableShortcut",
          type: "boolean",
          default: "true",
          description: "监听 ⌘K / Ctrl K 打开面板。",
        },
      ],
    },
  ],
  keys: [
    { keys: "⌘K / Ctrl K", action: "打开命令面板" },
    { keys: "ArrowDown / ArrowUp", action: "在可见结果之间循环移动" },
    { keys: "Enter", action: "执行当前高亮命令并关闭面板" },
    { keys: "Esc", action: "关闭面板" },
  ],
  stylingHooks: [
    { name: 'data-slot="command-palette"', description: "面板内容容器。" },
    { name: 'data-slot="command-palette-group"', description: "结果分组。" },
    { name: 'data-slot="command-palette-item"', description: "单条命令，当前项带 data-active。" },
    { name: "aria-selected", description: "当前高亮项，供读屏和样式使用。" },
    { name: "aria-controls", description: "搜索输入指向结果 listbox 的 id。" },
    { name: "aria-activedescendant", description: "搜索输入指向当前高亮选项的 id，方向键切换时同步更新。" },
    { name: 'data-slot="command-palette-footer"', description: "底部键盘提示条。" },
  ],
  classNameContract: [
    {
      part: "CommandPalette",
      accepts: "top, width, max-width, margin",
      guidance:
        "只改面板位置和宽度；内边距、圆角、背景、阴影和分组间距由 Dialog 和块内部决定。",
    },
  ],
  accessibility: [
    "DialogTitle 和 DialogDescription 以 sr-only 提供给读屏，对话框有稳定名称。",
    "Command 输入自带 role=\"combobox\"；块会同步 aria-controls 指向结果 listbox、aria-activedescendant 指向当前选项，并随搜索或方向键移动把高亮项滚动到可视区域。",
    "结果分组用 role=\"group\" 标注组名，选项用 role=\"option\" 和 aria-selected。",
    "打开时自动聚焦搜索框；底部列出 Esc、方向键和 Enter 的键盘提示。",
    "关闭后焦点由 Base UI Dialog 归还给触发元素。",
  ],
  gotchas: [
    "当前 Command 组件的列表是带 Portal 的扁平列表，不支持分组标题；CommandPalette 用 Command 的搜索输入捕获查询，再在 Dialog 内渲染真正的分组结果。",
    "Command 在面板里以 open={false} 使用，避免它的 Portal 列表和 Dialog 的焦点陷阱冲突；不要手动把 Command 的列表打开。",
    "commands 的 group 按首次出现顺序分组；同一组请写在相邻位置。查询同时匹配 label、group 和 keywords。",
  ],
  patterns: [
    {
      title: "Workspace actions",
      description: "把页面、动作和设置分成三组，给常用动作补 shortcut 字符串，底部键盘提示由组件统一提供。",
      code: `const commands: CommandPaletteCommand[] = [
  { id: "intro", label: "Getting Started", group: "Pages" },
  { id: "shortcuts", label: "Keyboard shortcuts", group: "Actions", shortcut: "?" },
  { id: "site", label: "Site settings", group: "Settings" },
]`,
    },
  ],
})
