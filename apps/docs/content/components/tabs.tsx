import { TabsDemo, TabsLineDemo } from "@/components/examples/tabs-demo"
import { TabsPlayground } from "@/components/playgrounds/tabs"
import { defineComponentDoc } from "../component-doc-types"

const defaultTabsCode = `<Tabs defaultValue="overview" className="w-full max-w-md">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview" className="text-body text-muted-foreground">
    Traffic, rankings, and assistant activity in one place.
  </TabsContent>
  <TabsContent value="activity" className="text-body text-muted-foreground">
    Recent edits, comments, and suggestions.
  </TabsContent>
  <TabsContent value="settings" className="text-body text-muted-foreground">
    Project details, domains, and access.
  </TabsContent>
</Tabs>`

const lineTabsCode = `<Tabs defaultValue="overview" className="w-full max-w-md">
  <TabsList variant="line">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview" className="text-body text-muted-foreground">
    Traffic, rankings, and assistant activity in one place.
  </TabsContent>
  <TabsContent value="activity" className="text-body text-muted-foreground">
    Recent edits, comments, and suggestions.
  </TabsContent>
  <TabsContent value="settings" className="text-body text-muted-foreground">
    Project details, domains, and access.
  </TabsContent>
</Tabs>`

export default defineComponentDoc({
  slug: "tabs",
  title: "Tabs",
  group: "Navigation",
  description:
    "在同一区域切换多个视图，基于 Base UI Tabs。支持默认分段样式和 line 下划线样式，键盘方向键切换标签。",
  playground: <TabsPlayground />,
  examples: [
    {
      id: "default",
      title: "Default",
      description: "TabsList 默认使用灰底分段样式，选中项抬升并带弱阴影。",
      render: <TabsDemo />,
      code: defaultTabsCode,
    },
    {
      id: "line",
      title: "Line",
      description: "TabsList 传 variant=\"line\" 时使用下划线指示器，适合页面级视图切换。",
      render: <TabsLineDemo />,
      code: lineTabsCode,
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
    { keys: "← / →", action: "在标签之间切换并激活" },
    { keys: "Home / End", action: "跳到第一个或最后一个标签" },
    { keys: "Tab", action: "进入当前面板内容" },
  ],
  stylingHooks: [
    { name: 'data-slot="tabs"', description: "根容器。" },
    { name: 'data-slot="tabs-list"', description: "标签列表，带 data-variant。" },
    { name: 'data-slot="tabs-trigger"', description: "标签按钮，带 data-active。" },
    { name: 'data-slot="tabs-content"', description: "内容面板。" },
  ],
  classNameContract: [
    {
      part: "Tabs",
      accepts: "width, max-w-*, margin, grid placement",
      guidance: "布局方向与间距由组件控制。",
    },
    {
      part: "TabsContent",
      accepts: "width, margin, padding, text-* alignment",
      guidance: "面板字号和颜色由内容决定，组件只设置 text-body。",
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
      description: "页面级切换用 line 变体，内容区保持同一宽度。",
      render: <TabsLineDemo />,
      code: lineTabsCode,
    },
  ],
})
