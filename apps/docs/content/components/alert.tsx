import { AlertPlayground } from "@/components/playgrounds/alert"
import {
  AlertBannerDemo,
  AlertVariantsDemo,
} from "@/components/examples/alert-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "alert",
  title: "Alert",
  description:
    "行内状态提示，支持 destructive、success、warning、info 四种语义变体和 banner 通栏样式。用 AlertAction 放一个轻量操作，不要让提示承担主要导航。",
  group: "Content",
  playground: <AlertPlayground />,
  examples: [
    {
      id: "variants",
      title: "Variants",
      description:
        "按语义选择 variant，不按颜色选择。默认样式用于中性提示，四种状态变体自带 surface、border 和 icon token。",
      render: <AlertVariantsDemo />,
      code: `<Alert variant="success">
  <CircleCheck />
  <AlertTitle>Published</AlertTitle>
  <AlertDescription>Readers can see the new version now.</AlertDescription>
</Alert>`,
    },
    {
      id: "banner",
      title: "Banner",
      description:
        "banner 去掉左右和上边框，适合放在页面或文档顶部。AlertAction 默认是 secondary + small 的 Button。",
      render: <AlertBannerDemo />,
      code: `<Alert variant="info" banner>
  <Info />
  <AlertTitle>Migration guide updated</AlertTitle>
  <AlertDescription>Follow the new steps before upgrading to v2.</AlertDescription>
  <AlertAction onClick={dismiss}>Dismiss</AlertAction>
</Alert>`,
    },
  ],
  anatomy: `<Alert variant="destructive">
  <CircleAlert />
  <AlertTitle>Deployment failed</AlertTitle>
  <AlertDescription>Check the build logs before retrying.</AlertDescription>
  <AlertAction>View logs</AlertAction>
</Alert>`,
  props: [
    {
      part: "Alert",
      props: [
        {
          name: "variant",
          type: '"default" | "destructive" | "success" | "warning" | "info"',
          default: '"default"',
          description: "语义变体，决定边框、背景、文字和图标颜色。",
        },
        {
          name: "banner",
          type: "boolean",
          default: "false",
          description: "通栏样式：去掉左右和上边框并减小纵向内边距。",
        },
        {
          name: "role",
          type: "string",
          default: '"alert"',
          description: "可覆盖为 status 或 note，控制读屏器播报方式。",
        },
      ],
    },
    {
      part: "AlertTitle",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "提示标题，占 grid 第二列。",
        },
      ],
    },
    {
      part: "AlertDescription",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "补充说明；状态变体下继承提示色并降低不透明度。",
        },
      ],
    },
    {
      part: "AlertAction",
      props: [
        {
          name: "variant / size",
          type: "ButtonVariant / ButtonSize",
          default: '"secondary" / "small"',
          description:
            "透传给 Button；用 render 换成链接时一并传 nativeButton={false}。",
        },
        {
          name: "onClick",
          type: "React.MouseEventHandler",
          description: "操作回调，例如关闭横幅。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦 AlertAction 或提示内的链接" },
    { keys: "Enter / Space", action: "触发 AlertAction" },
  ],
  stylingHooks: [
    { name: 'data-slot="alert"', description: "根元素。" },
    { name: 'data-variant="..."', description: "当前语义变体。" },
    { name: 'data-banner', description: "存在时表示通栏样式。" },
    { name: 'data-slot="alert-title"', description: "标题 part。" },
    { name: 'data-slot="alert-description"', description: "说明 part。" },
    { name: 'data-slot="alert-action"', description: "操作按钮 part。" },
  ],
  classNameContract: [
    {
      part: "Alert",
      accepts: "width, max-width, margin, placement, grid",
      guidance:
        "只改布局和宽度。颜色、圆角、边框和内边距由 variant / banner 决定。",
    },
    {
      part: "AlertAction",
      accepts: "margin, align-self, justify-self",
      guidance: "按钮高度、配色和圆角由 Button 的 variant / size 控制。",
    },
  ],
  accessibility: [
    "默认 role=\"alert\" 会立即播报；页面加载时的静态提示建议传 role=\"status\" 或 role=\"note\"。",
    "作为装饰的图标要加 aria-hidden=\"true\"；有信息量的图标在 AlertTitle 中给出文字说明。",
    "不要只靠颜色表达状态，标题和说明要写明发生了什么。",
    "AlertAction 是 Button，保留可见文字或提供 aria-label。",
  ],
  gotchas: [
    "图标必须作为 Alert 的直接子元素，才能进入 has-[>svg] 的 icon 列；包在 div 里会被当成普通内容。",
    "banner 去掉左右和上边框，通常放在页面或文档容器顶部，不要悬空放在卡片中间。",
    "AlertAction 不传 variant 时默认是 secondary + small；需要主导航时改用 link 卡片或页面级按钮。",
  ],
  patterns: [
    {
      title: "Dismissible banner",
      description:
        "横幅用本地状态记录是否显示，关闭后保留一个恢复入口或直接移除。",
      code: `const [visible, setVisible] = useState(true)

{visible ? (
  <Alert variant="info" banner>
    <Info />
    <AlertTitle>Migration guide updated</AlertTitle>
    <AlertDescription>Follow the new steps before upgrading.</AlertDescription>
    <AlertAction onClick={() => setVisible(false)}>Dismiss</AlertAction>
  </Alert>
) : null}`,
    },
  ],
})
