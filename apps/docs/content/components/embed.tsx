import { EmbedLinkCardDemo } from "@/components/examples/embed/link-card"
import { EmbedFileCardDemo } from "@/components/examples/embed/file-card"
import { EmbedExternalLinkDemo } from "@/components/examples/embed/external-link"
import { EmbedDownloadableFileCardDemo } from "@/components/examples/embed/downloadable-file-card"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "embed",
  title: "Embed",
  description:
    "链接卡片和文件卡片的低层组合件：Embed 作为容器，可渲染成 div 或通过 render 换成链接；其余部分负责图标、标题、描述、元信息和尾部操作。",
  group: "Components",
  examples: [
    {
      id: "link-card",
      title: "Link card",
      description:
        "链接卡片用 render={<a href />} 加 interactive 获得悬停和焦点环；EmbedAction 只是视觉容器。",
      render: <EmbedLinkCardDemo />,
      code: exampleSources["embed/link-card"],
    },
    {
      id: "file-card",
      title: "File card",
      description:
        "文件卡片保留普通 div，不假装可点击，用 meta 展示大小和格式。",
      render: <EmbedFileCardDemo />,
      code: exampleSources["embed/file-card"],
    },
    {
      id: "external-link",
      title: "External link",
      description:
        "外链同样通过 render 渲染为锚点，并用 target=\"_blank\" 与 rel=\"noreferrer\" 标注新窗口打开。",
      render: <EmbedExternalLinkDemo />,
      code: exampleSources["embed/external-link"],
    },
  ],
  anatomy: `<Embed interactive render={<a href="/docs" />}>
  <EmbedIcon><FileText /></EmbedIcon>
  <EmbedContent>
    <EmbedTitle>Getting started</EmbedTitle>
    <EmbedDescription>A short description of the target.</EmbedDescription>
    <EmbedMeta>minthe.dev/docs</EmbedMeta>
  </EmbedContent>
  <EmbedAction><ArrowUpRight /></EmbedAction>
</Embed>`,
  props: [
    {
      part: "Embed",
      props: [
        {
          name: "render",
          type: "ReactElement | render function",
          description:
            "Base UI render prop，用来把容器换成 a 或路由 Link；传入可访问元素时不需要 nativeButton。",
        },
        {
          name: "interactive",
          type: "boolean",
          default: "false",
          description: "启用悬停背景和 focus-visible 焦点环，通常与 render 成链接一起使用。",
        },
      ],
    },
    {
      part: "EmbedIcon",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "40px 图标容器，图标自动 16px，可放 lucide 图标或缩略图。",
        },
      ],
    },
    {
      part: "EmbedContent",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "纵向内容列，自动占满剩余宽度并允许截断。",
        },
      ],
    },
    {
      part: "EmbedTitle",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "单行截断的标题文字。",
        },
      ],
    },
    {
      part: "EmbedDescription",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "最多两行的描述文本。",
        },
      ],
    },
    {
      part: "EmbedMeta",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "域名、文件大小或格式等次要信息。",
        },
      ],
    },
    {
      part: "EmbedAction",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "尾部视觉操作区，通常放箭头或外链图标。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦链接卡片（当根元素是 a / Link）" },
    { keys: "Enter", action: "打开链接卡片的地址" },
  ],
  stylingHooks: [
    { name: 'data-slot="embed"', description: "根元素，带 group/embed。" },
    { name: 'data-interactive', description: "启用 interactive 时存在。" },
    { name: 'data-slot="embed-icon"', description: "左侧图标容器。" },
    { name: 'data-slot="embed-content"', description: "中间内容列。" },
    { name: 'data-slot="embed-title"', description: "标题。" },
    { name: 'data-slot="embed-description"', description: "描述。" },
    { name: 'data-slot="embed-meta"', description: "元信息。" },
    { name: 'data-slot="embed-action"', description: "右侧操作区。" },
  ],
  classNameContract: [
    {
      part: "Embed",
      accepts: "width, max-width, margin, placement",
      guidance: "只改布局和尺寸。背景、边框、圆角、阴影由组件决定。",
    },
    {
      part: "EmbedContent",
      accepts: "flex, min-width, gap",
      guidance: "通常不需要修改；不要覆盖 truncate / min-w-0 负责的截断行为。",
    },
  ],
  accessibility: [
    "链接卡片必须通过 render 渲染为真正的 <a> 或路由 Link，保留 href 和键盘可达性。",
    "interactive 只负责视觉悬停和焦点环，不会自己添加链接语义或 href。",
    "不要在链接根元素内部再放 button 或嵌套 a，浏览器不允许交互元素嵌套。",
    "文件卡片不可点击时保持 div 根元素，不要假装可点击；需要下载时改用真实链接或按钮。",
  ],
  gotchas: [
    "Embed 使用 Base UI useRender，让 render 的属性和内部 className 正确合并；render 不是 button，因此不需要 nativeButton。",
    "EmbedAction 是视觉容器，不是按钮；箭头图标建议加 aria-hidden=\"true\"。",
    "EmbedTitle 默认白空间 truncate，长链接需要给父容器宽度或 max-width。",
    "文件卡片没有内置下载逻辑，需要下载时用 render 换成带 download 属性的 a。",
  ],
  patterns: [
    {
      title: "Downloadable file card",
      description:
        "文件卡片用 render 渲染成带 download 的链接，interactive 提供悬停反馈。",
      render: <EmbedDownloadableFileCardDemo />,
      code: exampleSources["embed/downloadable-file-card"],
    },
  ],
})
