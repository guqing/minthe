import { AnalyticsOverviewDemo } from "@/components/examples/analytics-screen/overview"
import { AnalyticsStatCardDemo } from "@/components/examples/analytics-screen/stat-card"
import { AnalyticsExportFiltersDemo } from "@/components/examples/analytics-screen/export-filters"
import { AnalyticsCustomStatStripDemo } from "@/components/examples/analytics-screen/custom-stat-strip"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "analytics-screen",
  title: "Analytics screen",
  description:
    "分析页组合块：Traffic、Rankings、Assistant、Search、Automations、Feedback 六个分区，带页面筛选菜单、日期范围菜单、Export to CSV 按钮、统计卡片和图表/表格空状态。",
  group: "Blocks",
  examples: [
    {
      id: "overview",
      title: "Overview",
      description:
        "侧栏分区导航更新 aria-current 并滚动到对应分区；右上角工具条包含 Filter、日期范围和 Export to CSV，回调结果同步显示在演示状态行。",
      render: <AnalyticsOverviewDemo />,
      code: exampleSources["analytics-screen/overview"],
    },
    {
      id: "stat-card",
      title: "Stat card",
      description:
        "AnalyticsStatCard 展示数值与趋势徽章，AnalyticsEmptyState 展示无数据状态；切换日期区间可在两者之间切换。",
      render: <AnalyticsStatCardDemo />,
      code: exampleSources["analytics-screen/stat-card"],
    },
  ],
  anatomy: `<AnalyticsScreen>
  <aside aria-label="Analytics">
    <nav aria-label="Analytics sections">
      <button aria-current="true">Traffic</button>
    </nav>
  </aside>
  <main>
    <AnalyticsStatCard label="Views" value="4" change="100%" trend="up" />
    <AnalyticsEmptyState title="No automations for this deployment" />
  </main>
</AnalyticsScreen>`,
  props: [
    {
      part: "AnalyticsScreen",
      props: [
        {
          name: "defaultSection",
          type: "AnalyticsSection",
          default: '"traffic"',
          description:
            "初始侧栏分区：traffic、rankings、assistant、search、automations、feedback。",
        },
        {
          name: "defaultPageFilter",
          type: "string",
          default: '"all"',
          description: "Filter 菜单初始值，可选 all、/、/quickstart。",
        },
        {
          name: "defaultDateRange",
          type: "string",
          default: '"Last 30 days"',
          description: "日期范围菜单初始预设。",
        },
        {
          name: "onSectionChange",
          type: "(section: AnalyticsSection) => void",
          description: "点击侧栏分区时触发。",
        },
        {
          name: "onPageFilterChange",
          type: "(page: string) => void",
          description: "选择页面过滤项时触发。",
        },
        {
          name: "onDateRangeChange",
          type: "(range: string) => void",
          description: "选择日期预设时触发。",
        },
        {
          name: "onExport",
          type: "(state: { page: string; dateRange: string }) => void",
          description:
            "点击 Export to CSV 时以当前筛选和日期范围触发，并宣告 CSV export started。",
        },
        {
          name: "onSetupRouting",
          type: "() => void",
          description: "Assistant 分区点击 Set up routing 时触发。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如高度和宽度。",
        },
      ],
    },
    {
      part: "AnalyticsStatCard",
      props: [
        { name: "label", type: "string", description: "必填。统计项名称。" },
        {
          name: "value",
          type: "ReactNode",
          description: "必填。主数值，tabular-nums 对齐。",
        },
        {
          name: "change",
          type: "string",
          description: "可选。变化百分比徽章文字。",
        },
        {
          name: "trend",
          type: '"up" | "down" | "neutral"',
          default: '"neutral"',
          description: "决定变化徽章变体与箭头方向。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "AnalyticsEmptyState",
      props: [
        { name: "title", type: "ReactNode", description: "必填。空状态标题。" },
        { name: "description", type: "ReactNode", description: "可选说明。" },
        { name: "className", type: "string", description: "只接受布局类。" },
      ],
    },
  ],
  keys: [
    {
      keys: "Tab / Shift+Tab",
      action: "在侧栏分区、Filter、日期范围、Export 按钮和各分区控件之间移动",
    },
    {
      keys: "Enter / Space",
      action: "切换分区、打开菜单、触发导出或 Set up routing",
    },
    { keys: "Arrow Up / Arrow Down", action: "在 Filter 和日期范围菜单项之间移动" },
    { keys: "Escape", action: "关闭菜单并归还焦点到触发器" },
  ],
  stylingHooks: [
    { name: 'data-slot="analytics-screen"', description: "根元素。" },
    { name: 'data-slot="analytics-rail"', description: "56px 装饰性 rail。" },
    {
      name: 'data-slot="analytics-sidebar" / "analytics-section-item"',
      description: "280px 侧栏与 32px 分区行；当前项带 data-active 与 aria-current。",
    },
    { name: 'data-slot="analytics-toolbar"', description: "Filter、日期范围与导出按钮。" },
    {
      name: 'data-slot="analytics-stat" / "analytics-stat-group"',
      description: "统计卡片与其 hairline 分隔容器。",
    },
    {
      name: 'data-slot="analytics-panel" / "analytics-empty-state"',
      description: "内容面板与空状态。",
    },
    {
      name: 'data-component="analytics-screen"',
      description: "根组件级选择器。",
    },
  ],
  classNameContract: [
    {
      part: "AnalyticsScreen",
      accepts: "height, min-h-*, max-h-*, width, max-w-*, margin, placement",
      guidance: "只改整体尺寸；侧栏宽度、内容最大宽度和滚动由组件决定。",
    },
    {
      part: "AnalyticsStatCard",
      accepts: "margin, padding, placement",
      guidance: "不要改字号、颜色或徽章样式；变化方向用 trend 控制。",
    },
    {
      part: "AnalyticsEmptyState",
      accepts: "margin, padding, placement",
      guidance: "虚线边框和文字层级固定。",
    },
  ],
  accessibility: [
    '侧栏是 aside aria-label="Analytics"，分区导航用 nav aria-label="Analytics sections"；当前分区设置 aria-current="true"。',
    "每个分区是带 aria-labelledby 的 section，标题由组件自动关联，便于按 region 名称定位。",
    "Filter 与日期范围菜单使用 Base UI MenuRadioGroup，触发器 aria-label 为 Filter pages 或 Date range: ...，菜单项是 menuitemradio。",
    "统计卡片不依赖颜色表达趋势：徽章同时包含箭头图标和百分比文字。",
    '导出结果通过 sr-only 的 role="status" aria-live="polite" 宣告 CSV export started。',
  ],
  gotchas: [
    '点击侧栏分区会调用 scrollIntoView({ behavior: "smooth", block: "start" })，在测试或非滚动容器里需要先判断元素存在。',
    "Rankings 默认显示 Human views 表格；切换到 Agent views 时切换为空状态 No rankings for this metric。",
    "Export to CSV 只触发 onExport 回调和状态宣告，不会在组件内部生成或下载文件。",
    "Filter 触发器在非默认页面时 aria-label 变为 Filter pages: <page>，页面过滤项的 value 是路径字符串。",
    "图表使用 Chart + ChartTimeSeries，数据全部为 0 时仍绘制平线而不是空状态。",
  ],
  patterns: [
    {
      title: "Export with active filters",
      description:
        "导出回调同时拿到当前页面筛选和日期范围，便于导出与视图一致的数据。",
      render: <AnalyticsExportFiltersDemo />,
      code: exampleSources["analytics-screen/export-filters"],
    },
    {
      title: "Custom stat strip",
      description:
        "AnalyticsStatCard 可单独放进任意 hairline 分隔容器，适合摘要条；按钮触发后更新数值。",
      render: <AnalyticsCustomStatStripDemo />,
      code: exampleSources["analytics-screen/custom-stat-strip"],
    },
  ],
})
