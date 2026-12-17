import { ImageDemo } from "@/components/examples/image-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "image",
  title: "Image",
  description:
    "内容图片组件：默认圆角、可选灰色 frame、图注，以及点击后打开 Dialog 的缩放查看。默认开启 zoom，可用 zoom={false} 关闭。",
  group: "Content",
  examples: [
    {
      id: "demo",
      title: "Zoom and frame",
      description:
        "点击第一张图片会打开带关闭按钮的放大对话框，支持 Escape 关闭；第二张图片启用 frame 并关闭 zoom。",
      render: <ImageDemo />,
      code: `<Image
  src="/dashboard.png"
  alt="Product dashboard illustration"
  caption="Click the image to open it in a zoom dialog."
/>
<Image
  src="/dashboard.png"
  alt="Framed product illustration"
  frame
  zoom={false}
  caption="Framed image with zoom disabled."
/>`,
    },
  ],
  anatomy: `<Image
  src="/dashboard.png"
  alt="Product dashboard illustration"
  caption="Dashboard overview"
  frame
  zoom
/>`,
  props: [
    {
      part: "Image",
      props: [
        {
          name: "src / alt",
          type: "string",
          description: "必填。图片地址和替代文本。",
        },
        {
          name: "caption",
          type: "ReactNode",
          description: "可选图注，渲染在 figcaption。",
        },
        {
          name: "frame",
          type: "boolean",
          default: "false",
          description: "给图片加灰色边框和 p-2 背景，与 Frame 视觉一致。",
        },
        {
          name: "zoom",
          type: "boolean",
          default: "true",
          description: "点击图片打开缩放 Dialog；关闭后渲染普通图片。",
        },
        {
          name: "zoomLabel",
          type: "string",
          description: "缩放按钮的 aria-label；默认是 Zoom image: {alt}。",
        },
        {
          name: "loading / width / height ...",
          type: "img attributes",
          description: "其余属性透传给原生 img。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦图片缩放按钮" },
    { keys: "Enter / Space", action: "打开缩放 Dialog" },
    { keys: "Escape", action: "关闭缩放 Dialog" },
  ],
  stylingHooks: [
    { name: 'data-slot="image"', description: "figure 根元素。" },
    { name: 'data-frame', description: "启用 frame 时存在。" },
    { name: 'data-slot="image-media"', description: "图片外层容器。" },
    { name: 'data-slot="image-zoom-trigger"', description: "可点击的缩放按钮。" },
    { name: 'data-slot="image-zoom-img"', description: "Dialog 内的放大图。" },
    { name: 'data-slot="image-caption"', description: "figcaption 图注。" },
  ],
  classNameContract: [
    {
      part: "Image",
      accepts: "width, max-width, margin, placement",
      guidance: "只改布局。圆角、边框和内边距由 frame 和组件决定。",
    },
  ],
  accessibility: [
    "alt 必填且要有内容含义；图片同时是按钮内容，缩放按钮用 aria-label 给出清晰名称。",
    "Dialog 内使用 sr-only 的 DialogTitle 提供可访问名称，并提供 Dialog 自带的 Close 按钮。",
    "caption 使用 figcaption，与图片语义关联。",
    "zoomed Dialog 打开后焦点在弹层内，Escape 关闭并归还焦点到触发按钮。",
  ],
  gotchas: [
    "组件使用原生 img，不会自动优化图片；需要响应式 srcset 时直接传 sizes / srcSet。",
    "默认 zoom=true 会为每张图片创建 Dialog 和一个按钮；纯装饰图片请传 zoom={false} 或用 alt=\"\"。",
    "可点击的 Image 本身已经是按钮，不要再把它包进另一个链接或按钮里。",
    "frame 只影响边框背景；缩放弹层始终直接展示原图。",
  ],
  patterns: [
    {
      title: "Documentation figure",
      description: "带图注的文档截图，允许读者点击放大查看细节。",
      code: `<Image
  src="/screenshots/inspector.png"
  alt="Inspector panel showing spacing tokens"
  caption="Inspector surfaces the active spacing token."
  loading="lazy"
/>`,
    },
  ],
})
