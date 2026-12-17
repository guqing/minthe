import { TabsDefaultDemo } from "@/components/examples/tabs/default"
import { TabsLineDemo } from "@/components/examples/tabs/line"
import { TabsControlledDemo } from "@/components/examples/tabs/controlled"
import { TabsVerticalDemo } from "@/components/examples/tabs/vertical"
import { TabsPageViewsDemo } from "@/components/examples/tabs/page-views"
import { TabsPlayground } from "@/components/playgrounds/tabs"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "tabs",
  title: "Tabs",
  group: "Components",
  description:
    "在同一区域切换多个视图，基于 Base UI Tabs。支持默认分段样式和 line 下划线样式，键盘方向键切换标签。",
  playground: <TabsPlayground />,
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "TabsList 默认使用灰底分段样式，选中项抬升并带弱阴影；onValueChange 同步当前标签。",
      render: <TabsDefaultDemo />,
      code: exampleSources["tabs/default"],
    },
    {
      id: "line",
      title: "Line",
      description:
        "TabsList 传 variant=\"line\" 时使用下划线指示器，适合页面级视图切换。",
      render: <TabsLineDemo />,
      code: exampleSources["tabs/line"],
    },
    {
      id: "controlled",
      title: "Controlled tabs",
      description:
        "通过 value 和 onValueChange 接管当前标签；外部 Previous / Next view 按钮也能切换面板。",
      render: <TabsControlledDemo />,
      code: exampleSources["tabs/controlled"],
    },
    {
      id: "vertical",
      title: "Vertical tabs",
      description:
        "orientation=\"vertical\" 时标签纵向排列，方向键改为上下移动，适合设置分区。",
      render: <TabsVerticalDemo />,
      code: exampleSources["tabs/vertical"],
    },
  ],
  anatomy: `<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Panel content</TabsContent>
  <TabsContent value="activity">Panel content</TabsContent>
</Tabs>`,
  props: [
    {
      part: "Tabs",
      props: [
        {
          name: "value / defaultValue",
          type: "string",
          description: "受控或非受控的当前标签值。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "切换标签回调，保留 Base UI eventDetails。",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "标签排列方向，决定方向键行为。",
        },
      ],
    },
    {
      part: "TabsList",
      props: [
        {
          name: "variant",
          type: '"default" | "line"',
          default: '"default"',
          description: "分段背景样式或下划线样式。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如宽度、margin 或位置。",
        },
      ],
    },
    {
      part: "TabsTrigger",
      props: [
        {
          name: "value",
          type: "string",
          description: "必填。与 TabsContent 的 value 对应。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用当前标签。",
        },
      ],
    },
    {
      part: "TabsContent",
      props: [
        {
          name: "value",
          type: "string",
          description: "必填。与 TabsTrigger 的 value 对应。",
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "隐藏时保留面板 DOM。",
        },
      ],
    },
  ],
  keys: [
    { keys: "← / →", action: "横向标签之间切换并激活" },
    { keys: "↑ / ↓", action: "纵向标签之间切换并激活" },
    { keys: "Home / End", action: "跳到第一个或最后一个标签" },
    { keys: "Tab", action: "进入当前面板内容" },
  ],
  stylingHooks: [
    { name: 'data-slot="tabs"', description: "根容器，带 data-orientation。" },
    {
      name: 'data-slot="tabs-list"',
      description: "标签列表，带 data-variant 和 data-orientation。",
    },
    {
      name: 'data-slot="tabs-trigger"',
      description: "标签按钮，选中时带 data-active。",
    },
    { name: 'data-slot="tabs-content"', description: "内容面板。" },
  ],
  classNameContract: [
    {
      part: "Tabs",
      accepts: "width, max-width, margin, grid placement",
      guidance: "只改容器布局；方向、间距和标签样式由组件决定。",
    },
    {
      part: "TabsList",
      accepts: "width, margin, position",
      guidance: "样式由 variant 决定，不要用 className 重设背景或圆角。",
    },
    {
      part: "TabsContent",
      accepts: "width, margin, padding, grid placement",
      guidance: "面板字号由组件设置；文字颜色放在内部元素上。",
    },
  ],
  accessibility: [
    "每个 TabsTrigger 必须有可见文字，不要只放图标。",
    "Base UI 自动维护 tablist、tab、tabpanel 角色和 aria-controls。",
    "方向键在标签之间移动并选中，Tab 键离开标签列表进入面板。",
  ],
  gotchas: [
    "Tabs 的 value 与 defaultValue 类型是单个 string；与 Segmented control 的数组值不同。",
    "line 样式需要 Tabs 容器提供宽度，否则下划线只覆盖标签本身。",
    "不要在 TabsContent 中再嵌套 Tabs 而不改 value 名称，避免面板 id 冲突。",
  ],
  patterns: [
    {
      title: "Page views",
      description:
        "页面级切换用 line 变体，内容区保持同一宽度；每个面板的面板内容用卡片承载。",
      render: <TabsPageViewsDemo />,
      code: exampleSources["tabs/page-views"],
    },
  ],
})
