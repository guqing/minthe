import { SpinnerButtonDemo } from "@/components/examples/spinner/button"
import { SpinnerInlineDemo } from "@/components/examples/spinner/inline"
import { SpinnerSizesDemo } from "@/components/examples/spinner/sizes"
import { SpinnerStatusDemo } from "@/components/examples/spinner/status"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "spinner",
  title: "Spinner",
  description:
    "16px 的不确定进度指示器（旋转 Loader2），默认 role=\"status\"、aria-label=\"Loading\"，颜色继承 currentColor。",
  group: "Components",
  examples: [
    {
      id: "sizes",
      title: "Sizes",
      description:
        "默认 16px；需要其他尺寸时只通过 className 设置 size-*，不要改颜色。",
      render: <SpinnerSizesDemo />,
      code: exampleSources["spinner/sizes"],
    },
    {
      id: "inline",
      title: "Inline with text",
      description:
        "和状态文字并排放在同一行，通过 aria-label 说明正在加载的内容；颜色跟随父元素文字色。",
      render: <SpinnerInlineDemo />,
      code: exampleSources["spinner/inline"],
    },
    {
      id: "status",
      title: "Toggle loading status",
      description:
        "在异步状态切换里用 Spinner 表示进行中，完成后保留文字反馈；示例按钮用于切换两者。",
      render: <SpinnerStatusDemo />,
      code: exampleSources["spinner/status"],
    },
  ],
  anatomy: `<Spinner />
<Spinner className="size-6" aria-label="Loading workspace" />`,
  props: [
    {
      part: "Spinner",
      props: [
        {
          name: "className",
          type: "string",
          description: "只用于尺寸和布局（如 size-6）；颜色继承 currentColor。",
        },
        {
          name: "aria-label",
          type: "string",
          default: '"Loading"',
          description: "给状态角色的可访问名称，说明加载内容。",
        },
        {
          name: "role",
          type: "string",
          default: '"status"',
          description: "默认作为状态区域；可覆盖但需保留可访问名称。",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "—",
      action: "Spinner 是非交互状态指示器，不进入 Tab 顺序，不响应按键。",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="spinner"', description: "根 SVG 元素。" },
    { name: "animate-spin", description: "持续旋转动画。" },
    { name: "currentColor", description: "图标颜色继承父元素文字颜色。" },
    { name: 'role="status"', description: "默认状态角色。" },
  ],
  classNameContract: [
    {
      part: "Spinner",
      accepts: "size-*, width, height, placement, margin",
      guidance:
        "只改尺寸和布局；着色请给父元素设置语义文字颜色，不要直接覆盖 SVG 颜色。",
    },
  ],
  accessibility: [
    "Spinner 默认带 role=\"status\" 和 aria-label=\"Loading\"；加载具体内容时覆盖 aria-label 说明正在做什么。",
    "需要读屏器播报进度的场景，把 Spinner 与可见状态文字放在同一个状态区域内。",
    "如果相邻文字已经完整描述加载状态，给 Spinner 加 aria-hidden=\"true\" 避免重复播报。",
  ],
  gotchas: [
    "不要把 Spinner 手动放进 Button 的图标槽；Button 的 loading prop 会保留焦点、设置 aria-busy 并处理图标。",
    "不要用 className 写 text-* 或 fill-* 着色；颜色继承 currentColor，通过父元素控制。",
    "Spinner 只表达不确定进度；有明确百分比时用文字或自行绘制的进度条说明。",
    "动画始终运行；需要减少动态效果时在调用方按 prefers-reduced-motion 用文字替代。",
  ],
  patterns: [
    {
      title: "Button loading state",
      description:
        "按钮进行中用 Button 自带的 loading，而不是在 children 里塞 Spinner；禁用态和 aria-busy 一并处理。",
      render: <SpinnerButtonDemo />,
      code: exampleSources["spinner/button"],
    },
  ],
})
