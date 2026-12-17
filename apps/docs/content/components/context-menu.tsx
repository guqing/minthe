import {
  ContextMenuDemo,
  ContextMenuCheckableDemo,
} from "@/components/examples/context-menu-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "context-menu",
  title: "Context menu",
  description:
    "在右键或长按时打开、跟随指针定位的菜单，基于 Base UI Context Menu，菜单项能力与 Menu 一致。",
  group: "Overlays",
  examples: [
    {
      id: "basic",
      title: "Right click",
      description:
        "ContextMenuTrigger 默认无视觉样式，示例用卡片表面类包裹可交互区域，右键打开菜单。",
      render: <ContextMenuDemo />,
      code: `<ContextMenu>
  <ContextMenuTrigger>
    Right-click anywhere in this area
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuGroup>
      <ContextMenuLabel>Actions</ContextMenuLabel>
      <ContextMenuItem>Duplicate</ContextMenuItem>
      <ContextMenuItem>Rename</ContextMenuItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem defaultChecked>
      Show grid
    </ContextMenuCheckboxItem>
  </ContextMenuContent>
</ContextMenu>`,
    },
    {
      id: "secondary",
      title: "Grouped with checkbox",
      description: "分组标题、分隔线和复选项可以组合使用。",
      render: <ContextMenuCheckableDemo />,
      code: `<ContextMenuContent>
  <ContextMenuGroup>
    <ContextMenuLabel>View</ContextMenuLabel>
    <ContextMenuItem>Open in new tab</ContextMenuItem>
  </ContextMenuGroup>
  <ContextMenuSeparator />
  <ContextMenuCheckboxItem>Always on top</ContextMenuCheckboxItem>
</ContextMenuContent>`,
    },
  ],
  anatomy: `<ContextMenu>
  <ContextMenuTrigger>Right-click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuGroup>
      <ContextMenuLabel>Actions</ContextMenuLabel>
      <ContextMenuItem>Duplicate</ContextMenuItem>
      <ContextMenuItem>Rename</ContextMenuItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem defaultChecked>Show grid</ContextMenuCheckboxItem>
  </ContextMenuContent>
</ContextMenu>`,
  props: [
    {
      part: "ContextMenu",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的菜单开关。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "菜单开关回调，保留响应的指针位置和 reason 信息。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用右键打开。",
        },
      ],
    },
    {
      part: "ContextMenuTrigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换触发区域元素。",
        },
        {
          name: "className",
          type: "string",
          description:
            "触发区域默认无样式；可按需加布局类，或像示例一样加卡片表面类。",
        },
      ],
    },
    {
      part: "ContextMenuContent",
      props: [
        {
          name: "side / align",
          type: '"top" | "bottom" ... / "start" | "center" | "end"',
          default: '"bottom" / "start"',
          description: "相对指针或 anchor 的定位。",
        },
        {
          name: "sideOffset / alignOffset",
          type: "number",
          default: "4 / 0",
          description: "弹层偏移量。",
        },
        {
          name: "anchor",
          type: "Element | RefObject | VirtualElement",
          description: "可选的自定义锚点，默认跟随指针。",
        },
      ],
    },
    {
      part: "ContextMenuItem / ContextMenuCheckboxItem / ContextMenuRadioItem / ContextMenuLinkItem / ContextMenuLabel / ContextMenuSeparator / ContextMenuGroup",
      props: [
        {
          name: "onClick / onCheckedChange / onValueChange",
          type: "function",
          description: "与 Menu 对应项一致，保留 Base UI 的 eventDetails。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用菜单项。",
        },
        {
          name: "closeOnClick",
          type: "boolean",
          default: "true（Item）/ false（LinkItem）",
          description: "点击后是否关闭菜单。",
        },
      ],
    },
  ],
  keys: [
    { keys: "右键 / 长按", action: "在指针位置打开菜单" },
    { keys: "ArrowDown / ArrowUp", action: "在菜单项间移动" },
    { keys: "Home / End", action: "跳到首项 / 末项" },
    { keys: "Enter / Space", action: "激活菜单项" },
    { keys: "Escape", action: "关闭菜单" },
  ],
  stylingHooks: [
    { name: 'data-slot="context-menu-trigger"', description: "右键触发区域。" },
    { name: 'data-slot="context-menu-content"', description: "菜单弹层。" },
    { name: 'data-slot="context-menu-item"', description: "普通菜单项。" },
    { name: "data-highlighted", description: "当前高亮项。" },
    { name: "data-disabled", description: "禁用态。" },
    { name: "data-open / data-closed", description: "弹层开关状态。" },
  ],
  classNameContract: [
    {
      part: "ContextMenuTrigger",
      accepts: "width, height, min-height, margin, grid placement（默认无视觉样式）",
      guidance:
        "ContextMenuTrigger 默认不附带卡片样式；需要可见表面时由调用方或示例组合表面类。",
    },
    {
      part: "ContextMenuContent",
      accepts: "min-width, max-height, position, z-index, margin",
      guidance: "背景、阴影和圆角由组件决定。",
    },
    {
      part: "ContextMenu*Item / Label / Separator / Group",
      accepts: "margin, grid, scroll-mt-*",
      guidance: "不要改颜色、圆角、字号或字重。",
    },
  ],
  accessibility: [
    "右键触发区域是普通元素，请在内部提供可见文本或 aria-label 说明可操作的区域。",
    "打开后的菜单暴露 role=\"menu\"，菜单项暴露 menuitem / menuitemcheckbox / menuitemradio。",
    "Base UI 支持键盘打开（ContextMenu 键或 Shift+F10）和完整的菜单方向键导航。",
    "Escape 关闭菜单并把焦点还给触发区域。",
  ],
  gotchas: [
    "ContextMenuLabel 必须放在 ContextMenuGroup 或 ContextMenuRadioGroup 内。",
    "ContextMenuTrigger 默认渲染 <div>，不要在其中嵌套按钮等交互元素来承载菜单。",
    "菜单定位是 fixed 的 Portal；容器有 transform 时会把 fixed 锚定到容器，注意布局层级。",
    "LinkItem 默认不关闭菜单；需要关闭时传 closeOnClick。",
  ],
  patterns: [
    {
      title: "卡片操作区",
      description: "把右键菜单绑定在文件卡片上，点击菜单项执行操作。",
      code: `<ContextMenu>
  <ContextMenuTrigger className="w-64">
    <FileCard />
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Open</ContextMenuItem>
    <ContextMenuItem>Rename</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    },
  ],
})
