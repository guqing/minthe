import { ScrollAreaBasicDemo } from "@/components/examples/scroll-area/basic"
import { ScrollAreaPanelDemo } from "@/components/examples/scroll-area/panel"
import { ScrollAreaSectionsDemo } from "@/components/examples/scroll-area/sections"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "scroll-area",
  title: "Scroll area",
  description:
    "基于 Base UI Scroll Area 的滚动容器，自带细圆角滚动条和可聚焦视口；必须给容器明确高度或最大高度才会出现滚动。",
  group: "Components",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "外层容器负责宽度、边框和圆角；ScrollArea 只给固定高度（h-40）和宽度（w-full），内容超出后出现垂直滚动条。",
      render: <ScrollAreaBasicDemo />,
      code: exampleSources["scroll-area/basic"],
    },
    {
      id: "sections",
      title: "Grouped list",
      description:
        "内容可以按分组纵向排列；分组标题使用 meta-sm，条目使用 body。",
      render: <ScrollAreaSectionsDemo />,
      code: exampleSources["scroll-area/sections"],
    },
  ],
  anatomy: `<div className="w-64 overflow-hidden rounded-md border border-border">
  <ScrollArea className="h-40 w-full">
    <div className="flex flex-col gap-2 p-3">
      {/* scrollable content */}
    </div>
  </ScrollArea>
</div>`,
  props: [
    {
      part: "ScrollArea",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "必须提供高度或最大高度以及宽度（如 h-40 w-full），滚动条才会出现；只写布局类，边框和圆角放在外层容器。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "可滚动内容，渲染在内部 viewport 中。",
        },
        {
          name: "overflowEdgeThreshold",
          type: "number | Partial<{ xStart: number; xEnd: number; yStart: number; yEnd: number }>",
          default: "0",
          description: "触发溢出边缘状态属性前的像素阈值。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换根元素。",
        },
      ],
    },
    {
      part: "ScrollBar",
      props: [
        {
          name: "orientation",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          description:
            "滚动条方向，写入 data-orientation；ScrollArea 内置使用默认的垂直滚动条，ScrollBar 单独导出用于需要自定义滚动条组合的场景。",
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "视口不可滚动时是否仍保留滚动条 DOM 元素。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；滑块颜色固定使用 border。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦 / 离开可滚动视口" },
    { keys: "Arrow keys / Page Up / Page Down", action: "聚焦后滚动内容" },
  ],
  stylingHooks: [
    { name: 'data-slot="scroll-area"', description: "根容器。" },
    { name: 'data-slot="scroll-area-viewport"', description: "可滚动视口，可聚焦并带 focus-visible 焦点环。" },
    { name: 'data-slot="scroll-area-scrollbar"', description: "滚动条轨道。" },
    { name: 'data-slot="scroll-area-thumb"', description: "圆角滚动条滑块，颜色使用 border。" },
    { name: 'data-orientation="vertical"', description: "滚动条方向。" },
  ],
  classNameContract: [
    {
      part: "ScrollArea",
      accepts: "width, height, max-height, margin, placement",
      guidance:
        "只写布局尺寸类，高度或 max-height 是必需的；边框和圆角放在外层容器，不要覆盖滚动条颜色或视口样式。",
    },
    {
      part: "ScrollBar",
      accepts: "margin, placement",
      guidance:
        "只改布局；轨道、滑块颜色和尺寸由组件决定，不要覆盖。",
    },
  ],
  accessibility: [
    "ScrollArea 视口默认可聚焦（tabIndex=0）并带 focus-visible 焦点环，键盘可以滚动内容。",
    "滚动容器内容保持自然 DOM 顺序；不要用 position: absolute 打乱阅读顺序。",
    "需要提示可滚动时，在容器上添加 aria-label 或可见标题说明区域内容。",
  ],
  gotchas: [
    "没有设置高度或 max-height 时内容会撑开容器，不会出现滚动条。",
    "不要把交互菜单或 Dialog 挂在滚动内容的 overflow 边界之外导致裁剪；需要浮层时使用 Dialog、Popover 等自带锚点定位的组件。",
    "ScrollArea 内置只渲染垂直 ScrollBar，横向溢出可以滚动但没有可见的横向滚动条样式。",
    "滚动条滑块颜色使用 border token，不要在 className 里改滚动条颜色。",
  ],
  patterns: [
    {
      title: "Panel with fixed header",
      description: "外部容器负责边框，标题固定在顶部，ScrollArea 只包住可滚动的日志主体。",
      render: <ScrollAreaPanelDemo />,
      code: exampleSources["scroll-area/panel"],
    },
  ],
})
