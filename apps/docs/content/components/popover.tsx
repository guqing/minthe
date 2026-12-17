import { PopoverBasicDemo } from "@/components/examples/popover/basic"
import { PopoverControlledDemo } from "@/components/examples/popover/controlled"
import { PopoverInlineConfirmationDemo } from "@/components/examples/popover/inline-confirmation"
import { PopoverWithFormDemo } from "@/components/examples/popover/with-form"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "popover",
  title: "Popover",
  description:
    "锚定在触发器上的非模态浮层，基于 Base UI Popover，支持标题与描述、受控展开、表单内容和任意交互。",
  group: "Components",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "Trigger 组合一个 Button，Content 通过 Portal 渲染并跟随触发器定位；下方显示当前展开状态。",
      render: <PopoverBasicDemo />,
      code: exampleSources["popover/basic"],
    },
    {
      id: "controlled",
      title: "Controlled",
      description:
        "传 open 与 onOpenChange 控制展开状态；内容区里的按钮可以主动关闭浮层。",
      render: <PopoverControlledDemo />,
      code: exampleSources["popover/controlled"],
    },
    {
      id: "with-form",
      title: "With form",
      description:
        "浮层里可以放输入控件；用 Label 关联输入框，保存后关闭并反馈结果。",
      render: <PopoverWithFormDemo />,
      code: exampleSources["popover/with-form"],
    },
  ],
  anatomy: `<Popover>
  <PopoverTrigger render={<Button variant="secondary" size="base" />}>
    Open popover
  </PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Project details</PopoverTitle>
      <PopoverDescription>Last updated today.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
  props: [
    {
      part: "Popover",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的展开状态。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "展开状态变化回调，保留 Base UI 的 reason 和 event。",
        },
        {
          name: "modal",
          type: "boolean | 'trap-focus'",
          default: "false",
          description: "是否锁定外部交互或陷阱焦点；一般浮层保持非模态。",
        },
      ],
    },
    {
      part: "PopoverTrigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "替换触发元素；通常组合 Button，不是原生 button 时加 nativeButton={false}。",
        },
        {
          name: "id",
          type: "string",
          description: "配合外部 Label 的 htmlFor 使用。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用触发器。",
        },
      ],
    },
    {
      part: "PopoverContent",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          default: '"bottom"',
          description: "相对触发器的弹出方向。",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"center"',
          description: "对齐方式。",
        },
        {
          name: "sideOffset / alignOffset",
          type: "number",
          default: "4 / 0",
          description: "弹层偏移量。",
        },
        {
          name: "initialFocus",
          type: "boolean | RefObject | function",
          description: "打开时的初始焦点；默认按 Base UI 行为决定。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受宽度、max-width 等布局类；背景和阴影由组件决定。",
        },
      ],
    },
    {
      part: "PopoverHeader / PopoverTitle / PopoverDescription",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；字号、颜色和间距由组件决定。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter / Space / ArrowDown", action: "在触发器上打开浮层" },
    { keys: "Tab / Shift+Tab", action: "在触发器和浮层内可交互元素间移动焦点" },
    { keys: "Escape", action: "关闭浮层并把焦点还给触发器" },
  ],
  stylingHooks: [
    { name: 'data-slot="popover"', description: "根节点标记（Root 不直接渲染 DOM）。" },
    { name: 'data-slot="popover-trigger"', description: "触发元素。" },
    { name: 'data-slot="popover-content"', description: "浮层容器。" },
    { name: 'data-slot="popover-header" / "popover-title" / "popover-description"', description: "标题和说明区域。" },
    { name: "data-popup-open", description: "触发器处于打开态。" },
    { name: "data-open / data-closed", description: "弹层开关动画状态。" },
    { name: "data-side", description: "当前弹出方向。" },
    { name: "focus-visible:shadow-focus-ring", description: "焦点环。" },
  ],
  classNameContract: [
    {
      part: "PopoverTrigger",
      accepts: "width, margin, grid placement",
      guidance: "通常 render 成 Button；不要在触发器上覆盖颜色和圆角。",
    },
    {
      part: "PopoverContent",
      accepts: "width, max-width, padding, margin, position, z-index",
      guidance: "默认 w-72；宽度可按内容调整，背景、阴影和圆角由组件决定。",
    },
    {
      part: "PopoverHeader / PopoverTitle / PopoverDescription",
      accepts: "margin, gap, grid, scroll-mt-*",
      guidance: "不要改字号、字重或颜色。",
    },
  ],
  accessibility: [
    "PopoverTrigger 保留原生按钮语义；用 Button render 时继承按钮文字作为可访问名称。",
    "PopoverTitle 会关联弹层的 aria-labelledby，PopoverDescription 关联 aria-describedby；有标题时优先使用这两个 part。",
    "默认非模态：点击外部或按 Escape 关闭并把焦点还给触发器；需要锁定页面时传 modal。",
    "Popover 非模态且可通过外部点击或 Escape 关闭；破坏性、不可撤销的操作应使用 AlertDialog，可撤销的轻量确认才放进 Popover。",
  ],
  gotchas: [
    "Popover 没有导出 Close part；需要内容内按钮关闭时用受控 open 和 onOpenChange，或调用 actionsRef.close。",
    "PopoverContent 默认固定宽度 w-72；表单或自定义面板用 className 调整宽度布局，不要覆盖视觉样式。",
    "render 换成非 <button> 元素时记得 nativeButton={false}。",
    "浮层渲染在 Portal 中；祖先元素的 transform 会影响定位坐标系，注意层级和滚动容器。",
  ],
  patterns: [
    {
      title: "Inline confirmation",
      description: "用非模态浮层确认轻量可撤销操作，避免打断当前页面流程；破坏性不可撤销操作仍用 AlertDialog。",
      render: <PopoverInlineConfirmationDemo />,
      code: exampleSources["popover/inline-confirmation"],
    },
  ],
})
