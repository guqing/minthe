import { FrameDefaultDemo } from "@/components/examples/frame/default"
import { FrameUncaptionedDemo } from "@/components/examples/frame/uncaptioned"
import { FrameFramedMediaDemo } from "@/components/examples/frame/framed-media"
import { FrameEdgeToEdgeScreenshotDemo } from "@/components/examples/frame/edge-to-edge-screenshot"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "frame",
  title: "Frame",
  description:
    "用灰色下沉背景包住示例、截图或视频的容器，可选图注。适合展示 UI 片段和媒体预览，与正文保持视觉间距。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Captioned example",
      description:
        "Frame 给内容加灰色边框、圆角和 p-2 内边距；caption 渲染在下方 figcaption 中。",
      render: <FrameDefaultDemo />,
      code: exampleSources["frame/default"],
    },
    {
      id: "uncaptioned",
      title: "Uncaptioned frame",
      description:
        "不传 caption 时不渲染 figcaption，只保留媒体容器。",
      render: <FrameUncaptionedDemo />,
      code: exampleSources["frame/uncaptioned"],
    },
    {
      id: "framed-media",
      title: "Framed media",
      description:
        "直接子元素 img / video 会被铺满宽度并加圆角；默认内边距让媒体与边框保持间距。",
      render: <FrameFramedMediaDemo />,
      code: exampleSources["frame/framed-media"],
    },
  ],
  anatomy: `<Frame caption="Dashboard overview">
  <img src="/screenshot.png" alt="Dashboard overview" />
</Frame>`,
  props: [
    {
      part: "Frame",
      props: [
        {
          name: "caption",
          type: "ReactNode",
          description: "可选图注，渲染在 figure 底部的 figcaption。",
        },
        {
          name: "contentClassName",
          type: "string",
          description: "覆盖内部灰色容器的布局类，例如截图贴边时用 p-0。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "示例、截图、video 或 iframe。",
        },
      ],
    },
  ],
  keys: [{ keys: "—", action: "无键盘交互；内部视频或控件保留自身键盘行为" }],
  stylingHooks: [
    { name: 'data-slot="frame"', description: "figure 根元素。" },
    { name: 'data-slot="frame-content"', description: "灰色边框容器。" },
    { name: 'data-slot="frame-caption"', description: "figcaption 图注。" },
  ],
  classNameContract: [
    {
      part: "Frame",
      accepts: "width, max-width, margin, placement",
      guidance: "只改布局。背景、边框、圆角和内边距由组件决定。",
    },
    {
      part: "Frame contentClassName",
      accepts: "padding, height, aspect, layout",
      guidance: "贴边媒体可传 p-0；不要改背景色或边框颜色。",
    },
  ],
  accessibility: [
    "使用原生 figure 和 figcaption，图注与媒体有语义关联。",
    "Frame 内的图片必须提供 alt；视频提供 controls 和可访问标题。",
    "caption 应描述图的内容或来源，不要只是重复文件名。",
  ],
  gotchas: [
    "默认内部容器有 p-2 内边距；全幅截图或视频通常通过 contentClassName=\"p-0\" 贴边。",
    "Frame 不提供点击放大或灯箱；需要内容图片缩放时使用 Image 组件。",
    "直接子元素 img / video 会被样式铺满宽度并加圆角；嵌套深层 div 时需要自己控制宽高。",
  ],
  patterns: [
    {
      title: "Edge-to-edge screenshot",
      description: "截图用 p-0 去掉内边距，图注仍保留在图外。",
      render: <FrameEdgeToEdgeScreenshotDemo />,
      code: exampleSources["frame/edge-to-edge-screenshot"],
    },
  ],
})
