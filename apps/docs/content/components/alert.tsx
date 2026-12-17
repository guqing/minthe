import { AlertPlayground } from "@/components/playgrounds/alert"
import { AlertDefaultDemo } from "@/components/examples/alert/default"
import { AlertVariantsDemo } from "@/components/examples/alert/variants"
import { AlertBannerDemo } from "@/components/examples/alert/banner"
import { AlertActionDemo } from "@/components/examples/alert/action"
import { AlertTopNoticeDemo } from "@/components/examples/alert/top-notice"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "alert",
  title: "Alert",
  description:
    "行内状态提示，支持 default、destructive、success、warning、info 五种语义变体和 banner 通栏样式。用 AlertAction 放一个轻量操作，不要让提示承担主要导航。",
  group: "Components",
  playground: <AlertPlayground />,
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "中性提示用于保存、同步等普通反馈；默认 role 是 alert，加载时出现的静态提示传 role=\"status\"。",
      render: <AlertDefaultDemo />,
      code: exampleSources["alert/default"],
    },
    {
      id: "variants",
      title: "Variants",
      description:
        "按语义选择 variant，不按颜色选择。四种状态变体自带 surface、border 和 icon token，图标作为直接子元素进入左侧 icon 列。",
      render: <AlertVariantsDemo />,
      code: exampleSources["alert/variants"],
    },
    {
      id: "banner",
      title: "Banner with restore",
      description:
        "banner 去掉左右和上边框，适合放在页面或文档顶部。演示用本地状态关闭横幅，并保留一个恢复入口。",
      render: <AlertBannerDemo />,
      code: exampleSources["alert/banner"],
    },
    {
      id: "action",
      title: "With action",
      description:
        "AlertAction 默认是 secondary + small 的 Button，适合确认或跳转等轻量操作；操作后应在标题和说明中给出结果。",
      render: <AlertActionDemo />,
      code: exampleSources["alert/action"],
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
      title: "Page top notice",
      description:
        "文档页或控制台顶部的通栏提示用 banner + warning，搭配 primary 的链接操作引导到迁移说明；静态提示传 role=\"status\"。",
      render: <AlertTopNoticeDemo />,
      code: exampleSources["alert/top-notice"],
    },
  ],
})
