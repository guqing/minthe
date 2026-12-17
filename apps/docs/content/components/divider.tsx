import { DividerSolidDemo } from "@/components/examples/divider/solid"
import { DividerDashedLabelDemo } from "@/components/examples/divider/dashed-label"
import { DividerVerticalDemo } from "@/components/examples/divider/vertical"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "divider",
  title: "Divider",
  description:
    "0.5px 发丝分隔线，支持水平和垂直方向，可在水平分隔线上显示居中文字标签。用于内容块之间的静态分隔和登录选项之间的 “or” 标签；菜单、右键菜单和选择器内部的 Separator 仍使用各自的分隔部件。",
  group: "Components",
  examples: [
    {
      id: "solid",
      title: "Solid",
      description:
        "默认水平分隔，占满父容器宽度并在上下各保留 4px 间距，用 transform 缩放的 1px 色块画出 0.5px 发丝线。",
      render: <DividerSolidDemo />,
      code: exampleSources["divider/solid"],
    },
    {
      id: "dashed-label",
      title: "Dashed with label",
      description:
        "variant=\"dashed\" 绘制 6px 虚线和 6px 间隔；水平方向传入 children 会在两条线之间居中显示文字标签，此时根节点渲染为普通 div。",
      render: <DividerDashedLabelDemo />,
      code: exampleSources["divider/dashed-label"],
    },
    {
      id: "vertical",
      title: "Vertical",
      description:
        "orientation=\"vertical\" 渲染为 8px 宽的自拉伸列，线条绝对定位在列中间；需要 flex 或 grid 父容器提供明确高度。",
      render: <DividerVerticalDemo />,
      code: exampleSources["divider/vertical"],
    },
  ],
  anatomy: `<Divider variant="solid" />
<Divider variant="dashed">continue with</Divider>
<Divider variant="solid" orientation="vertical" />`,
  props: [
    {
      part: "Divider",
      props: [
        {
          name: "variant",
          type: '"solid" | "dashed"',
          required: true,
          description:
            "必填。solid 使用 border 发丝线；dashed 使用 stroke-strong 颜色绘制 6px 虚线和 6px 间隔。这是唯一的颜色控制，不通过 className 改色。",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description:
            "分隔方向。水平占满宽度并在上下各留 4px；垂直为 8px 宽的自拉伸列。",
        },
        {
          name: "children",
          type: "ReactNode",
          description:
            "仅水平方向有效：在两条线之间居中显示文字标签。垂直方向会静默丢弃 children。",
        },
        {
          name: "className",
          type: "string",
          description:
            "只作用于外层元素，接受布局类，例如 mx-*、my-*、py-0。宽度由 orientation 决定，不要用 w-* 覆盖。",
        },
        {
          name: "style",
          type: "CSSProperties",
          description:
            "只作用于外层元素；内部线条的颜色、粗细与虚线节奏由 variant 和 orientation 决定。",
        },
        {
          name: "...props",
          type: 'ComponentProps<"div">',
          description:
            "透传到外层 div，例如给无标签分隔线传 aria-label，或传 role=\"none\" 作为纯装饰。",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "—",
      action: "Divider 是非交互元素，不进入 Tab 顺序，不响应按键。",
    },
  ],
  stylingHooks: [
    {
      name: 'data-slot="divider" / data-component-item="divider"',
      description: "外层元素，带 data-orientation 与 data-variant。",
    },
    {
      name: 'data-slot="divider-line" / data-component-item="divider-line"',
      description: "内部发丝线；带标签的水平分隔线包含两条，可用 :first-child / :last-child 选择。",
    },
    {
      name: 'data-slot="divider-label" / data-component-item="divider-label"',
      description: "居中文字标签。",
    },
  ],
  classNameContract: [
    {
      part: "Divider",
      accepts: "margin, padding, placement, flex-*, self-*",
      guidance:
        "只改外层尺寸和布局。线条颜色、粗细与虚线节奏由 variant 和 orientation 决定；水平线内缩用 mx-*，不要用 px-*；垂直线缩短用 my-*，不要用 h-*。",
    },
  ],
  accessibility: [
    "无标签分隔线渲染为 role=\"separator\" 并带 aria-orientation。",
    "带文字标签的水平分隔线不渲染 separator；两条线都是 aria-hidden，读屏器只会读出标签文字。",
    "纯装饰分隔可传 role=\"none\"；需要名称的分隔线可传 aria-label。",
  ],
  gotchas: [
    "垂直分隔线需要父容器提供明确高度（例如 flex items-center 的 h-8 行）；在普通块级流中会塌缩为 0。",
    "水平分隔线用 mx-* 内缩；px-* 不会改变线条宽度。垂直线用 my-* 缩短；h-* 不会生效。",
    "标签只能是文字，不要放图标或按钮。",
    "菜单、右键菜单和选择器内部的条目分隔应使用各自的 Separator 部件，不要嵌套 Divider。",
  ],
})
