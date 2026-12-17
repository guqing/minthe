import { SeparatorHorizontalDemo } from "@/components/examples/separator/horizontal"
import { SeparatorSectionsDemo } from "@/components/examples/separator/sections"
import { SeparatorVerticalDemo } from "@/components/examples/separator/vertical"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "separator",
  title: "Separator",
  description:
    "1px 发丝线分隔符，基于 Base UI Separator，支持水平和垂直方向，默认带 role=\"separator\" 与 aria-orientation。",
  group: "Navigation",
  examples: [
    {
      id: "horizontal",
      title: "Horizontal",
      description: "默认水平分隔，宽度撑满父容器并占据 1px 高度。",
      render: <SeparatorHorizontalDemo />,
      code: exampleSources["separator/horizontal"],
    },
    {
      id: "vertical",
      title: "Vertical",
      description:
        "垂直分隔需要父容器有明确高度；示例在 h-8 的横向行里分隔文字和快捷键。",
      render: <SeparatorVerticalDemo />,
      code: exampleSources["separator/vertical"],
    },
  ],
  anatomy: `<Separator orientation="horizontal" />
<Separator orientation="vertical" />`,
  props: [
    {
      part: "Separator",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "分隔方向；同时写入 data-orientation 与 aria-orientation。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换根元素；默认渲染 div。",
        },
        {
          name: "role / aria-orientation",
          type: "string",
          description:
            "默认 role=\"separator\" 和对应方向；纯装饰分隔可传 role=\"none\"。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如宽度、margin 和 flex-*。",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "—",
      action: "Separator 是非交互分隔元素，不进入 Tab 顺序，不响应按键。",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="separator"', description: "根元素。" },
    { name: 'data-orientation="horizontal" | "vertical"', description: "当前方向。" },
    { name: "data-[orientation=horizontal]:h-px", description: "水平方向 1px 高。" },
    { name: "data-[orientation=vertical]:w-px", description: "垂直方向 1px 宽并 self-stretch。" },
    { name: "bg-border", description: "发丝线颜色。" },
  ],
  classNameContract: [
    {
      part: "Separator",
      accepts: "width, height, margin, placement, flex-*, self-*",
      guidance:
        "只改尺寸和布局。线条颜色和粗细由组件决定；垂直方向需要父容器提供高度。",
    },
  ],
  accessibility: [
    "Separator 默认渲染 role=\"separator\" 并带 aria-orientation，读屏器能识别结构分隔。",
    "纯视觉装饰（例如工具栏里的装饰线）传 role=\"none\"，避免产生多余语义。",
    "不要用 Separator 代替布局间距；需要留白时使用父容器 gap 或 margin。",
  ],
  gotchas: [
    "垂直 Separator 在父容器没有高度时不可见；常见写法是放进固定高度或 flex 拉伸的横向容器。",
    "不要用 className 改背景色；颜色固定使用 border token。",
    "不要用多个嵌套 Separator 模拟边框；容器边框直接写在布局元素上。",
  ],
  patterns: [
    {
      title: "Section divider",
      description: "设置页或文档区块之间用水平分隔线分组，配合小标题和说明文字。",
      render: <SeparatorSectionsDemo />,
      code: exampleSources["separator/sections"],
    },
  ],
})
