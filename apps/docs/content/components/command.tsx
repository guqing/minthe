import { CommandBasicDemo } from "@/components/examples/command/basic"
import { CommandControlledDemo } from "@/components/examples/command/controlled"
import { CommandShortcutsDemo } from "@/components/examples/command/shortcuts"
import { CommandWorkspaceActionsDemo } from "@/components/examples/command/workspace-actions"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "command",
  title: "Command",
  description:
    "从输入框过滤并选择动作或页面的轻量命令列表，基于 Base UI Autocomplete：支持空状态、图标、快捷键提示、受控展开和选择回调。",
  group: "Components",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "传 items 渲染动作列表；输入文字实时过滤，点击或回车后显示选中项。",
      render: <CommandBasicDemo />,
      code: exampleSources["command/basic"],
    },
    {
      id: "shortcuts",
      title: "With shortcuts",
      description:
        "每项可以带快捷提示；defaultOpen 让列表初始可见，方便在文档预览里直接体验过滤和选择。",
      render: <CommandShortcutsDemo />,
      code: exampleSources["command/shortcuts"],
    },
    {
      id: "controlled",
      title: "Controlled",
      description:
        "open 与 onOpenChange 控制列表开关；外部按钮可以切换展开状态。",
      render: <CommandControlledDemo />,
      code: exampleSources["command/controlled"],
    },
  ],
  anatomy: `<Command
  items={items}
  defaultOpen
  placeholder="Search commands..."
  onSelect={(item) => run(item)}
/>`,
  props: [
    {
      part: "Command",
      props: [
        {
          name: "items",
          type: "CommandItemData[]",
          description: "必填。候选项列表，输入值按 label 过滤。",
        },
        {
          name: "placeholder",
          type: "string",
          default: '"Search..."',
          description: "输入框占位文本。",
        },
        {
          name: "emptyText",
          type: "ReactNode",
          default: '"No results"',
          description: "没有匹配项时显示的文本。",
        },
        {
          name: "onSelect",
          type: "(item: CommandItemData) => void",
          description: "点击或选择某一项时触发；单条 item 的 onSelect 会先执行。",
        },
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的列表展开状态。",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "列表展开状态变化回调。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；作用于弹出列表容器。",
        },
        {
          name: "inputClassName",
          type: "string",
          description: "只接受布局类；作用于输入框。",
        },
      ],
    },
    {
      part: "CommandItemData",
      props: [
        {
          name: "value",
          type: "string",
          description: "必填。唯一标识，用于 key 和选择。",
        },
        {
          name: "label",
          type: "string",
          description: "必填。显示文本，也是过滤依据与可访问名称。",
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "可选的前置图标，自动缩放为 16px。",
        },
        {
          name: "shortcut",
          type: "ReactNode",
          description: "可选的行尾快捷键提示。",
        },
        {
          name: "onSelect",
          type: "() => void",
          description: "选中该项时先执行的单项回调。",
        },
      ],
    },
  ],
  keys: [
    { keys: "输入字符", action: "按 label 过滤候选项" },
    { keys: "ArrowDown / ArrowUp", action: "在候选项之间移动高亮" },
    { keys: "Enter", action: "选择高亮项" },
    { keys: "Escape", action: "关闭列表" },
  ],
  stylingHooks: [
    { name: 'data-slot="command-input"', description: "搜索输入框（role=\"combobox\"）。" },
    { name: 'data-slot="command-content"', description: "弹出列表容器。" },
    { name: 'data-slot="command-list"', description: "选项列表。" },
    { name: 'data-slot="command-item"', description: "单个命令项。" },
    { name: 'data-slot="command-empty"', description: "空结果提示。" },
    { name: "data-highlighted", description: "当前高亮项。" },
  ],
  classNameContract: [
    {
      part: "Command",
      accepts: "width, max-width, margin, grid placement",
      guidance:
        "弹出列表宽度绑定输入框的锚点宽度；外层容器负责宽度。不要覆盖背景、圆角和阴影。",
    },
    {
      part: "Command inputClassName",
      accepts: "width, margin, placement",
      guidance: "输入框默认 h-9、w-full；不要改边框、字号或焦点环。",
    },
  ],
  accessibility: [
    "输入框由 Base UI 暴露 role=\"combobox\" 和展开状态；用 placeholder 或外部 label 说明搜索目的。",
    "候选项以 role=\"option\" 暴露，输入值作为可访问名称；保持 label 清晰且不重复。",
    "空状态通过 command-empty 节点播报，不要用条件渲染替换掉它。",
    "列表通过 Portal 挂载并跟随输入框定位；Escape 关闭后焦点留在输入框。",
  ],
  gotchas: [
    "Command 的输入框会一直渲染，列表由 open 控制；没有 defaultOpen 时需要在输入框上聚焦或输入来打开。",
    "过滤比较的是 item.label；如果 label 包含动态文本，确保用户能输入到可匹配的关键词。",
    "Command 不支持分组或分隔线；需要分组时用多个列表或改用 Command Palette 等组合块。",
    "受控 open 时必须同时传 onOpenChange，否则内部关闭操作不会生效。",
  ],
  patterns: [
    {
      title: "Workspace actions",
      description: "把常用工作区操作集中到一个可搜索列表，选中后执行并显示结果。",
      render: <CommandWorkspaceActionsDemo />,
      code: exampleSources["command/workspace-actions"],
    },
  ],
})
