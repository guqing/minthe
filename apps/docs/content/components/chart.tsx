import { ChartTimeSeriesDemo } from "@/components/examples/chart/time-series"
import { ChartFunnelDemo } from "@/components/examples/chart/funnel"
import { ChartSankeyDemo } from "@/components/examples/chart/sankey"
import { ChartEmptyStateDemo } from "@/components/examples/chart/empty-state"
import { ChartConclusionInTitleDemo } from "@/components/examples/chart/conclusion-in-title"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "chart",
  title: "Chart",
  description:
    "用语义 SVG 和 chart-1…5 token 手绘的时间序列、漏斗和 Sankey 图表；不引入图表库，适合文档里的轻量数据摘要。",
  group: "Components",
  examples: [
    {
      id: "time-series",
      title: "Time series",
      description:
        "折线、可选面积和圆点都由 labels 与 series 的数组索引对应；颜色走 series.tone 的 1…5。演示按钮切换时间范围并更新同一张图。",
      render: <ChartTimeSeriesDemo />,
      code: exampleSources["chart/time-series"],
    },
    {
      id: "funnel",
      title: "Funnel",
      description:
        "按阶段顺序传 value；宽度相对第一阶段归一，右侧同时显示数值和转化率。演示在 7 天和 30 天数据间切换。",
      render: <ChartFunnelDemo />,
      code: exampleSources["chart/funnel"],
    },
    {
      id: "sankey",
      title: "Sankey",
      description:
        "节点按最长路径自动分层，连线粗细相对最大 flow 缩放；缺少 nodes 时从 links 推导。演示按来源过滤流量。",
      render: <ChartSankeyDemo />,
      code: exampleSources["chart/sankey"],
    },
    {
      id: "empty-state",
      title: "Empty state",
      description:
        "没有有效数据时渲染带 role=\"status\" 的空状态；emptyText 可覆盖默认文案。",
      render: <ChartEmptyStateDemo />,
      code: exampleSources["chart/empty-state"],
    },
  ],
  anatomy: `<Chart title="Weekly traffic" description="Visits over seven days">
  <ChartTimeSeries
    labels={["Mon", "Tue", "Wed"]}
    series={[{ name: "Visits", data: [420, 510, 480] }]}
  />
</Chart>`,
  props: [
    {
      part: "Chart",
      props: [
        {
          name: "title",
          type: "ReactNode",
          description: "图表标题，渲染为 figcaption 里的标题部分。",
        },
        {
          name: "description",
          type: "ReactNode",
          description: "标题下的补充说明。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "具体的图表：ChartTimeSeries、ChartFunnel 或 ChartSankey。",
        },
        {
          name: "className",
          type: "string",
          description: "只用于 figure 的外层布局。",
        },
      ],
    },
    {
      part: "ChartTimeSeries",
      props: [
        {
          name: "labels",
          type: "string[]",
          description: "x 轴标签，与每个 series.data 的索引一一对应。",
        },
        {
          name: "series",
          type: "{ name: string; data: number[]; tone?: 1 | 2 | 3 | 4 | 5 }[]",
          description: "一条或多条序列；tone 映射到 chart-1…5 token。",
        },
        {
          name: "height",
          type: "number",
          default: "220",
          description: "SVG viewBox 高度，宽度固定 640 并等比缩放。",
        },
        {
          name: "area",
          type: "boolean",
          default: "false",
          description: "在折线下填充 14% 透明度的面积。",
        },
        {
          name: "showGrid",
          type: "boolean",
          default: "true",
          description: "显示水平网格线。",
        },
        {
          name: "showLegend",
          type: "boolean",
          default: "true",
          description: "在图表下方显示图例。",
        },
        {
          name: "valueFormatter",
          type: "(value: number) => string",
          description: "格式化 y 轴刻度和圆点提示文本，默认 compact。",
        },
        {
          name: "ariaLabel",
          type: "string",
          description: "SVG 的无障碍名称；默认用序列数量和点数生成。",
        },
        {
          name: "emptyText",
          type: "ReactNode",
          description: "没有有效数据时的空状态文案。",
        },
        {
          name: "className",
          type: "string",
          description: "只用于外层布局。",
        },
      ],
    },
    {
      part: "ChartFunnel",
      props: [
        {
          name: "stages",
          type: "{ label: string; value: number; tone?: 1 | 2 | 3 | 4 | 5 }[]",
          description: "从顶到底的漏斗阶段；转化率相对第一阶段计算。",
        },
        {
          name: "valueFormatter",
          type: "(value: number) => string",
          description: "格式化阶段数值。",
        },
        {
          name: "ariaLabel",
          type: "string",
          description: "SVG 的无障碍摘要。",
        },
        {
          name: "emptyText",
          type: "ReactNode",
          description: "阶段为空时的空状态文案。",
        },
        {
          name: "className",
          type: "string",
          description: "只用于外层布局。",
        },
      ],
    },
    {
      part: "ChartSankey",
      props: [
        {
          name: "nodes",
          type: "{ id: string; label?: string; tone?: 1 | 2 | 3 | 4 | 5 }[]",
          description: "可选；省略时从 links 推导节点并使用 id 作为标签。",
        },
        {
          name: "links",
          type: "{ source: string; target: string; value: number; tone?: 1 | 2 | 3 | 4 | 5 }[]",
          description: "有向流量；非正值和自环会被忽略。",
        },
        {
          name: "height",
          type: "number",
          default: "260",
          description: "SVG viewBox 高度。",
        },
        {
          name: "valueFormatter",
          type: "(value: number) => string",
          description: "格式化连线提示里的数值。",
        },
        {
          name: "ariaLabel",
          type: "string",
          description: "SVG 的无障碍摘要。",
        },
        {
          name: "emptyText",
          type: "ReactNode",
          description: "没有有效连线时的空状态文案。",
        },
        {
          name: "className",
          type: "string",
          description: "只用于外层布局。",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "Tab",
      action:
        "图表本身不进入焦点顺序；如果图表可点击，请用外层链接或按钮承担焦点，并保留可读名称。",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="chart"', description: "Chart 根 figure。" },
    { name: 'data-slot="chart-time-series"', description: "时间序列根元素。" },
    { name: 'data-slot="chart-series"', description: "单条序列分组，带 data-series。" },
    { name: 'data-slot="chart-line"', description: "折线路径。" },
    { name: 'data-slot="chart-area"', description: "面积填充路径。" },
    { name: 'data-slot="chart-point"', description: "数据圆点，≤24 个点时显示。" },
    { name: 'data-slot="chart-funnel-stage"', description: "漏斗阶段分组。" },
    { name: 'data-slot="chart-link"', description: "Sankey 连线，带 data-source / data-target。" },
    { name: 'data-slot="chart-node"', description: "Sankey 节点，带 data-node / data-layer。" },
    { name: 'data-slot="chart-empty"', description: "空数据占位。" },
    { name: 'data-component="chart"', description: "组件级选择器。" },
  ],
  classNameContract: [
    {
      part: "Chart / ChartTimeSeries / ChartFunnel / ChartSankey",
      accepts: "width, max-w-*, margin, grid placement, position",
      guidance:
        "只用于外层布局。颜色、圆角、边框和字号由组件和 token 固定，不要用 className 改填充或描边。",
    },
  ],
  accessibility: [
    "三个图表都用 role=\"img\" 和 aria-label 提供摘要，默认摘要包含序列或节点数量；需要精确阅读时请在旁边提供数据表格。",
    "数据点通过 <title> 提供悬停提示；连线也有自己的 <title>。",
    "不要只靠颜色区分序列；图例同时显示序列名称。",
  ],
  gotchas: [
    "series.data 与 labels 按索引对齐；长度不足的点会被跳过，不会补零。",
    "Sankey 的节点分层和纵向排布是简化的单列布局；复杂循环或多层交叉图不适合用它。",
    "ChartTimeSeries 在点数超过 24 时隐藏圆点，减少 SVG 节点数量。",
    "不要在 className 里写 stroke-* 或 fill-* 覆盖语义 token。",
  ],
  patterns: [
    {
      title: "Conclusion in title",
      description:
        "标题写结论、description 写时间范围；不要把每个数字都塞进图里。",
      render: <ChartConclusionInTitleDemo />,
      code: exampleSources["chart/conclusion-in-title"],
    },
  ],
})
