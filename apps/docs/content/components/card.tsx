import { CardDefaultDemo } from "@/components/examples/card/default"
import { CardIconFooterDemo } from "@/components/examples/card/icon-footer"
import { CardMediaDemo } from "@/components/examples/card/media"
import { CardStretchedLinkDemo } from "@/components/examples/card/stretched-link"
import { CardNavigationCardDemo } from "@/components/examples/card/navigation-card"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "card",
  title: "Card",
  description:
    "内容卡片容器，提供 header、title、description、action、media、icon 和 footer 等扁平部分。支持图标卡、顶部图片、底部 CTA 以及整卡可点的 stretched title link。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Default card",
      description:
        "最小用法：Card 负责背景、边框、圆角和内边距，CardHeader 内放标题和一句说明。",
      render: <CardDefaultDemo />,
      code: exampleSources["card/default"],
    },
    {
      id: "icon-footer",
      title: "Icon and footer",
      description:
        "CardHeader 通过 icon prop 渲染图标块并自动调整标题列；CardAction 放在右上角，CardFooter 用上边框分隔操作区。",
      render: <CardIconFooterDemo />,
      code: exampleSources["card/icon-footer"],
    },
    {
      id: "media",
      title: "Media card",
      description:
        "CardMedia 用负外边距抵消 Card 的内边距，让封面图贴边显示；图片本身负责裁切。",
      render: <CardMediaDemo />,
      code: exampleSources["card/media"],
    },
    {
      id: "stretched-link",
      title: "Stretched title link",
      description:
        "href 让 CardTitle 渲染为链接，stretched 用伪元素把点击区域扩展到整张卡片；右侧卡片对比普通行内标题链接。",
      render: <CardStretchedLinkDemo />,
      code: exampleSources["card/stretched-link"],
    },
  ],
  anatomy: `<Card>
  <CardMedia>
    <img src="/cover.png" alt="Cover" />
  </CardMedia>
  <CardHeader icon={<Lock />}>
    <CardTitle href="/docs/private" stretched>Private pages</CardTitle>
    <CardDescription>Only invited teammates can open drafts.</CardDescription>
    <CardAction><span>…</span></CardAction>
  </CardHeader>
  <CardFooter>
    <Button variant="secondary" size="small">Manage access</Button>
  </CardFooter>
</Card>`,
  props: [
    {
      part: "Card",
      props: [
        {
          name: "className",
          type: "string",
          description: "布局类；卡片自带背景、边框、圆角和内边距。",
        },
      ],
    },
    {
      part: "CardHeader",
      props: [
        {
          name: "icon",
          type: "ReactNode",
          description: "可选图标，渲染为 CardIcon 并自动调整标题列。",
        },
      ],
    },
    {
      part: "CardTitle",
      props: [
        {
          name: "href",
          type: "string",
          description: "传入后渲染为原生锚点；不支持路由 Link，见 Gotchas。",
        },
        {
          name: "stretched",
          type: "boolean",
          default: "false",
          description: "把链接点击区域扩展到整张卡片（after 伪元素）。",
        },
        {
          name: "target / rel",
          type: "string",
          description: "透传给内部链接。",
        },
      ],
    },
    {
      part: "CardDescription",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "卡片说明文字，使用 muted-foreground。",
        },
      ],
    },
    {
      part: "CardAction",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "右上角操作区，占 header 的最后一列并跨两行。",
        },
      ],
    },
    {
      part: "CardMedia",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "贴边媒体区，图片会被裁切并铺满宽度。",
        },
      ],
    },
    {
      part: "CardIcon",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "32px 图标容器，图标默认 16px，也可单独使用。",
        },
      ],
    },
    {
      part: "CardFooter",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "底部 CTA 区域，顶部有细分隔线和横向排列。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦标题链接和卡片内的操作" },
    { keys: "Enter", action: "打开标题链接" },
  ],
  stylingHooks: [
    { name: 'data-slot="card"', description: "根元素，带 group/card。" },
    { name: 'data-slot="card-header"', description: "头部网格容器。" },
    { name: 'data-has-icon', description: "CardHeader 存在 icon 时出现。" },
    { name: 'data-slot="card-title-link"', description: "标题链接。" },
    { name: 'data-stretched', description: "标题链接启用整卡点击区域。" },
    { name: 'data-slot="card-media"', description: "顶部贴边媒体区域。" },
    { name: 'data-slot="card-footer"', description: "底部操作区域。" },
  ],
  classNameContract: [
    {
      part: "Card",
      accepts: "width, max-width, margin, position, grid item",
      guidance: "只改尺寸和放置。背景、边框、圆角、阴影和内边距由组件决定。",
    },
    {
      part: "CardMedia",
      accepts: "height, aspect, margin",
      guidance: "用于控制封面比例和高度；不要覆盖负外边距，否则不再贴边。",
    },
    {
      part: "CardFooter",
      accepts: "justify-content, margin",
      guidance: "按钮间距由 gap 控制；不要改边框颜色。",
    },
  ],
  accessibility: [
    "CardTitle 使用 h3，放在页面已有的标题层级下，不要跳级。",
    "使用 stretched 时不要在同卡片里放其它独立可交互控件，伪元素会覆盖整卡点击区域。",
    "CardMedia 内的图片必须提供 alt；纯装饰封面用 alt=\"\"。",
    "卡片本身不自动可点击；需要导航时通过 CardTitle href 提供真正的链接和键盘焦点。",
  ],
  gotchas: [
    "CardMedia 用 -mx-4 -mt-4 抵消 Card 默认 p-4；如果你改了 Card 的内边距，媒体区也不会再贴边。",
    "stretched 链接依赖 Card 上的 relative，组件已内置；把 CardTitle 移出 Card 会失去整卡点击区域。",
    "CardHeader 的 icon prop 只接受一个节点；多个图标请放进 CardIcon 或自定义布局。",
    "CardTitle 只支持原生链接属性，路由 Link 需要包一层自定义成分或后续扩展 render。",
  ],
  patterns: [
    {
      title: "Navigation card",
      description:
        "用 stretched title link 让整张卡片可点，同时在 footer 显示元信息而不是重复按钮。",
      render: <CardNavigationCardDemo />,
      code: exampleSources["card/navigation-card"],
    },
  ],
})
