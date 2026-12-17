import { BadgePlayground } from "@/components/playgrounds/badge"
import { BadgeCountDemo } from "@/components/examples/badge/count"
import { BadgeSizesDemo } from "@/components/examples/badge/sizes"
import { BadgeVariantsDemo } from "@/components/examples/badge/variants"
import { BadgeWithIconDemo } from "@/components/examples/badge/with-icon"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "badge",
  title: "Badge",
  description:
    "13px 的静态标签，用语义 variant 表达状态、分类或计数；支持 base / small 两种高度和可选图标。",
  group: "Components",
  playground: <BadgePlayground />,
  examples: [
    {
      id: "variants",
      title: "Variants",
      description:
        "按语义选择 variant，不按颜色选择。default 表示中性强调，success / warning / destructive / info 表示状态。",
      render: <BadgeVariantsDemo />,
      code: exampleSources["badge/variants"],
    },
    {
      id: "sizes",
      title: "Sizes",
      description:
        "base 高 24px，适合标题旁的状态；small 高 20px，适合表格、列表和紧凑的元数据行。",
      render: <BadgeSizesDemo />,
      code: exampleSources["badge/sizes"],
    },
    {
      id: "with-icon",
      title: "With icon",
      description:
        "图标固定 12px 并继承文字颜色，和文字一起表达状态；不要只靠颜色区分。",
      render: <BadgeWithIconDemo />,
      code: exampleSources["badge/with-icon"],
    },
  ],
  anatomy: `<Badge variant="success" size="base">
  <Check />
  Published
</Badge>`,
  props: [
    {
      part: "Badge",
      props: [
        {
          name: "variant",
          type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "success" | "warning" | "info"',
          default: '"default"',
          description: "语义变体；状态色和表面由 variant 决定。",
        },
        {
          name: "size",
          type: '"base" | "small"',
          default: '"base"',
          description: "base 高 24px，small 高 20px。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "标签文字，可放 12px 图标。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 placement、width 和 margin。",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "—",
      action: "Badge 是静态元素，没有内置键盘交互，也不进入 Tab 顺序。",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="badge"', description: "根元素。" },
    { name: "[&_svg]:size-3", description: "内部图标固定为 12px。" },
    { name: "[&_svg]:pointer-events-none", description: "内部图标不接收指针事件。" },
  ],
  classNameContract: [
    {
      part: "Badge",
      accepts: "placement, width, margin, shrink-*, self-*",
      guidance:
        "只改布局。颜色、边框、圆角和高度由 variant / size 决定；不要用背景或文字颜色类改语义。",
    },
  ],
  accessibility: [
    "状态不要只靠颜色表达；同时提供文字或图标。",
    "装饰性图标由组件统一设置尺寸，必要时给图标加 aria-hidden=\"true\"。",
    "Badge 是静态标签，不要绑定 onClick 当按钮用；可交互的标签改用 Button。",
  ],
  gotchas: [
    "overflow-hidden 会裁剪超长文本；长状态文案应缩短，而不是改字号。",
    "不要用 className 覆盖圆角或背景；需要不同语气时选择对应 variant。",
    "small 只用于紧凑元数据，正文标题旁保持 base。",
  ],
  patterns: [
    {
      title: "Count badge",
      description: "在导航项或元数据行里用 small 尺寸显示未读数量，紧跟在文字后面。",
      render: <BadgeCountDemo />,
      code: exampleSources["badge/count"],
    },
  ],
})
