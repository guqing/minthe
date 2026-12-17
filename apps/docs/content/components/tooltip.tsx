import { TooltipDemo, TooltipIconDemo } from "@/components/examples/tooltip-demo"
import { TooltipPlayground } from "@/components/playgrounds/tooltip"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "tooltip",
  title: "Tooltip",
  group: "Overlays",
  description:
    "悬停或聚焦时显示的简短说明，基于 Base UI Tooltip。TooltipProvider 统一延迟，触发器用 render 渲染按钮。",
  playground: <TooltipPlayground />,
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "TooltipTrigger 用 render 渲染 Button；TooltipContent 自动挂在反色表面上。",
      render: <TooltipDemo />,
      code: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<Button variant="secondary" size="base" />}>
      Hover me
    </TooltipTrigger>
    <TooltipContent>Tooltips use the inverse surface.</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
    },
    {
      id: "side",
      title: "Placement",
      description: "side 控制出现方向，默认 top；对齐方式由 align 控制。",
      code: `<TooltipContent side="bottom" align="start">
  Opens below the trigger.
</TooltipContent>`,
    },
  ],
  anatomy: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<Button variant="secondary" size="base" />}>
      Hover me
    </TooltipTrigger>
    <TooltipContent>Short hint text</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
  props: [
    {
      part: "TooltipProvider",
      props: [
        {
          name: "delay",
          type: "number",
          default: "0",
          description: "共享的打开延迟，单位毫秒。",
        },
      ],
    },
    {
      part: "Tooltip",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的打开状态。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "打开状态变化回调。",
        },
      ],
    },
    {
      part: "TooltipTrigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换触发元素，通常是 Button；不是原生 button 时传 nativeButton={false}。",
        },
      ],
    },
    {
      part: "TooltipContent",
      props: [
        {
          name: "side",
          type: '"top" | "right" | "bottom" | "left"',
          default: '"top"',
          description: "出现方向。",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "4",
          description: "与触发器的距离。",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"center"',
          description: "沿触发器边缘的对齐方式。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦触发器并显示提示" },
    { keys: "Escape", action: "关闭提示" },
  ],
  stylingHooks: [
    { name: 'data-slot="tooltip"', description: "Tooltip 根。" },
    { name: 'data-slot="tooltip-trigger"', description: "触发元素。" },
    { name: 'data-slot="tooltip-content"', description: "提示气泡。" },
    { name: "data-open / data-closed", description: "显示和隐藏动画状态。" },
  ],
  classNameContract: [
    {
      part: "TooltipContent",
      accepts: "max-w-*, width, margin",
      guidance: "背景使用 foreground 反色，不要改文字颜色。",
    },
  ],
  accessibility: [
    "触发器必须可聚焦；用 Button 的 render 渲染，保留键盘可达性。",
    "Tooltip 只放辅助说明，不要把关键信息或唯一操作藏在提示里。",
    "Escape 关闭提示，关闭后焦点留在触发器上。",
  ],
  gotchas: [
    "页面只需要一个 TooltipProvider，通常放在布局或页面根部。",
    "Tooltip 不是菜单，不能包含交互按钮；需要操作时用 Popover 或 Menu。",
    "图标按钮没有可见文字时用 aria-label 命名，再配 Tooltip。",
  ],
  patterns: [
    {
      title: "Icon button hint",
      description: "图标按钮用 Tooltip 补充说明，同时保留 aria-label。",
      render: <TooltipIconDemo />,
      code: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<Button variant="ghost" size="small" shape="square" aria-label="Copy" />}>
      <Copy />
    </TooltipTrigger>
    <TooltipContent>Copy</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
    },
  ],
})
