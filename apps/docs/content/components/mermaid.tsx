import { MermaidFlowchartDemo } from "@/components/examples/mermaid/flowchart"
import { MermaidSequenceDemo } from "@/components/examples/mermaid/sequence"
import { MermaidWithoutZoomDemo } from "@/components/examples/mermaid/without-zoom"
import { MermaidExplainFlowInDocsDemo } from "@/components/examples/mermaid/explain-a-flow-in-docs"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "mermaid",
  title: "Mermaid",
  description:
    "在文档卡片里渲染 Mermaid 图，支持缩放和全屏查看。Mermaid 在客户端懒加载；SSR 和渲染失败时显示原始 Mermaid 源码。",
  group: "Components",
  examples: [
    {
      id: "flowchart",
      title: "Flowchart",
      description:
        "常用 flow 图；标题栏提供缩小、百分比、放大、重置和全屏，图形区域可滚动。",
      render: <MermaidFlowchartDemo />,
      code: exampleSources["mermaid/flowchart"],
    },
    {
      id: "sequence",
      title: "Sequence diagram",
      description:
        "所有 Mermaid 图类型共用同一套卡片、缩放和全屏交互；源码作为常量传入，便于维护和复用。",
      render: <MermaidSequenceDemo />,
      code: exampleSources["mermaid/sequence"],
    },
    {
      id: "without-zoom",
      title: "Without zoom controls",
      description:
        "zoomable={false} 和 fullscreen={false} 会隐藏缩放与全屏按钮，只保留标题栏和静态图形。",
      render: <MermaidWithoutZoomDemo />,
      code: exampleSources["mermaid/without-zoom"],
    },
  ],
  anatomy: `<Mermaid
  title="Publishing flow"
  code={diagramSource}
/>`,
  props: [
    {
      part: "Mermaid",
      props: [
        {
          name: "code",
          type: "string",
          description: "必填。完整的 Mermaid 源码，不包含 fenced code block 标记。",
        },
        {
          name: "title",
          type: "ReactNode",
          default: '"Mermaid"',
          description: "标题栏和全屏对话框标题。",
        },
        {
          name: "ariaLabel",
          type: "string",
          description: "根 article 的可访问名称。",
        },
        {
          name: "zoomable",
          type: "boolean",
          default: "true",
          description: "显示 −、百分比、+ 和重置缩放控件，范围 50%–250%。",
        },
        {
          name: "fullscreen",
          type: "boolean",
          default: "true",
          description: "显示全屏按钮并使用 Dialog 打开大尺寸预览。",
        },
        {
          name: "onRenderError",
          type: "(error: unknown) => void",
          description: "Mermaid 渲染失败时回调；界面同时回退到源码。",
        },
        {
          name: "className",
          type: "string",
          description: "只用于外层布局。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在缩放、重置和全屏按钮之间移动" },
    { keys: "Enter / Space", action: "触发当前按钮；全屏打开后焦点进入 Dialog" },
    { keys: "Escape", action: "关闭全屏 Dialog 并返回触发按钮" },
  ],
  stylingHooks: [
    { name: 'data-slot="mermaid"', description: "根卡片，带 data-state=\"pending | ready | error\"。" },
    { name: 'data-slot="mermaid-header"', description: "标题和工具栏。" },
    { name: 'data-slot="mermaid-actions"', description: "缩放与全屏按钮组。" },
    { name: 'data-slot="mermaid-diagram"', description: "SVG 容器，带 data-zoom。" },
    { name: 'data-slot="mermaid-fallback"', description: "源码回退容器。" },
    { name: 'data-slot="mermaid-source"', description: "Mermaid 源码 <pre>。" },
    { name: 'data-slot="mermaid-fullscreen"', description: "全屏 Dialog 内的预览区域。" },
    { name: 'data-component="mermaid"', description: "组件级选择器。" },
  ],
  classNameContract: [
    {
      part: "Mermaid",
      accepts: "width, max-w-*, margin, position, grid placement",
      guidance:
        "只改卡片占位。内部标题栏、边框、滚动区域和缩放行为不接受视觉覆盖。",
    },
  ],
  accessibility: [
    "根元素使用 <article>，标题栏文字和 onRenderError 提供失败上下文；可通过 ariaLabel 覆盖名称。",
    "缩放按钮都有 aria-label（Zoom in / Zoom out / Reset zoom），百分比区域带 aria-live=\"polite\"。",
    "全屏使用 Dialog 并带 DialogTitle，支持 Escape 关闭和焦点管理。",
    "SSR 时直接渲染 <pre> 源码；客户端渲染成功后才替换成 SVG，失败时保留源码并显示说明。",
  ],
  gotchas: [
    "Mermaid 在客户端动态 import，SSR 输出总是源码回退；不要用服务端快照检查渲染结果。",
    "主题变量在每次渲染时从当前 CSS token 读取一次；切换深浅色后需要重新挂载或改 code 才会重新取色。",
    "securityLevel 固定为 strict；不要把用户输入直接当作 Mermaid 源码渲染。",
    "缩放只作用于图形容器，不会修改 SVG 的内联尺寸；超出卡片时在 mermaid-body 内滚动。",
    "渲染失败时错误可能来自 Mermaid 语法；先修正源码，onRenderError 只用于上报。",
  ],
  patterns: [
    {
      title: "Explain a flow in docs",
      description: "标题写明流程名，图内节点保持短标签；复杂图让用户用全屏查看。",
      render: <MermaidExplainFlowInDocsDemo />,
      code: exampleSources["mermaid/explain-a-flow-in-docs"],
    },
  ],
})
