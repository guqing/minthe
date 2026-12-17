import { ChartDistributionDemo } from "@/components/examples/chart/distribution"
import { ChartFunnelDemo } from "@/components/examples/chart/funnel"
import { ChartLinesDemo } from "@/components/examples/chart/lines"
import { ChartSankeyDemo } from "@/components/examples/chart/sankey"
import { exampleSources } from "@/components/examples/generated-sources"
import { ChartPlayground } from "@/components/playgrounds/chart"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "chart",
  title: "Chart",
  description:
    "Time-series charts over daily buckets, plus a stage funnel and a flow Sankey, drawn with Mentha tokens and no chart library. Bars stacks volumes split by category; Lines draws one 1px polyline per series for trends; Distribution collapses the whole period into one 20px bar split into shares that add up to 100%; Funnel shows stage-to-stage conversion as one tapered shape that fades per stage; Sankey draws flows between journey steps as ribbons. Hover shows a read-only tooltip.",
  group: "Components",
  playground: <ChartPlayground />,
  examples: [
    {
      id: "lines",
      title: "Lines",
      description:
        "One line per series. The related palette draws them as shades of one hue, for parts of one whole.",
      render: <ChartLinesDemo />,
      code: exampleSources["chart/lines"],
    },
    {
      id: "distribution",
      title: "Distribution",
      description:
        "Chart.Distribution collapses the period into one bar split into shares. The legend carries the numbers.",
      render: <ChartDistributionDemo />,
      code: exampleSources["chart/distribution"],
    },
    {
      id: "funnel",
      title: "Funnel",
      description:
        "Conversion from stage to stage as one tapered shape. Pass the stages to Chart.Root; the funnel draws its own legend.",
      render: <ChartFunnelDemo />,
      code: exampleSources["chart/funnel"],
    },
    {
      id: "sankey",
      title: "Sankey",
      description:
        "Flows between pages drawn as ribbons. Pass columns and links to Chart.Root. Long paths truncate from the start.",
      render: <ChartSankeyDemo />,
      code: exampleSources["chart/sankey"],
    },
  ],
  anatomy: `const series: ChartSeries[] = [
  { key: "assistant", label: "Assistant" },
  { key: "agent", label: "Agent" },
];

const data: ChartStackedDatum[] = [
  { date: "2026-02-01", values: { agent: 3800, assistant: 11_200 } },
  { date: "2026-02-02", values: { agent: 900, assistant: 17_600 } },
];

<Chart data={data} series={series}>
  <ChartHeader>
    <ChartTitle>Requests</ChartTitle>
  </ChartHeader>
  <ChartBars />
  <ChartLegend />
</Chart>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "data",
          type: "ChartStackedDatum[]",
          description: "One entry per day, already aggregated.",
        },
        {
          name: "series",
          type: "ChartSeries[]",
          description:
            "{ key, label, color? }. color pins a hue (see Gotchas). The first series is the stack bottom.",
        },
        {
          name: "palette",
          type: '"distinct" | "related"',
          default: '"distinct"',
          description: "Assigns colors by rank (see Gotchas).",
        },
        {
          name: "paletteIndex",
          type: "0 | 1 | 2 | 3 | 4",
          default: "0",
          description:
            'Start hue of a "related" chart, Funnel, or Sankey: gray, violet, crimson, sky, teal. Give each such chart on a page the next index.',
        },
        {
          name: "sort",
          type: "boolean",
          default: "true",
          description:
            "Sorts series by period total, largest first, before coloring; false keeps your order.",
        },
        {
          name: "loading",
          type: "boolean",
          default: "false",
          description: "Every part shows its skeleton. Wins over the empty state.",
        },
        {
          name: "empty",
          type: "ReactNode",
          default: '"No data yet."',
          description: "Shown when the active dataset is empty.",
        },
        {
          name: "stages",
          type: "ChartFunnelStage[]",
          description: "Funnel: { key, label, value } per stage, in order.",
        },
        {
          name: "columns",
          type: "ChartSankeyColumn[]",
          description:
            "Sankey: { label?, nodes: { key, label, value?, hint? }[] }.",
        },
        {
          name: "links",
          type: "ChartSankeyLink[]",
          description:
            "Sankey: { from, to, value } between node keys in adjacent columns.",
        },
      ],
    },
    {
      part: "ChartStackedDatum",
      props: [
        {
          name: "date",
          type: "string",
          description: 'A UTC day as "YYYY-MM-DD".',
        },
        {
          name: "values",
          type: "Record<string, number>",
          description:
            "Keyed by series key. Missing keys count as 0; negatives clamp to 0.",
        },
      ],
    },
    {
      part: "Funnel",
      props: [
        {
          name: "aria-label",
          type: "string",
          required: true,
          description: 'Names the role="img" shape.',
        },
      ],
    },
    {
      part: "Sankey",
      props: [
        {
          name: "aria-label",
          type: "string",
          required: true,
          description: "Captions the hidden flow table.",
        },
      ],
    },
    {
      part: "ChartTable",
      props: [
        {
          name: "label",
          type: "string",
          required: true,
          description: 'Value column header, such as "Token spend".',
        },
        {
          name: "title",
          type: "string",
          default: '"Source"',
          description: "Series column header.",
        },
      ],
    },
  ],
  stylingHooks: [
    { name: "chart", description: "The card." },
    { name: "chart-header", description: "Caption above the plot." },
    { name: "chart-title", description: "Chart name." },
    { name: "chart-bars", description: "Stacked bar plot." },
    { name: "chart-lines", description: "Polyline plot." },
    { name: "chart-distribution", description: "Single split bar." },
    { name: "chart-funnel", description: "Tapered stage shape." },
    { name: "chart-sankey", description: "Ribbon flow diagram." },
    { name: "chart-legend", description: "Totals strip." },
    { name: "chart-empty", description: "Empty box." },
    { name: "chart-plot", description: "Plot area." },
    { name: "chart-y-axis", description: "Y axis and its labels." },
    { name: "chart-x-axis-label", description: "One x axis label." },
    { name: "chart-swatch", description: "Legend and tooltip color chip." },
    { name: "chart-tooltip", description: "Shared hover tooltip." },
    { name: "chart-tooltip-row", description: "One tooltip series row." },
    { name: "chart-tooltip-label", description: "Tooltip series name." },
    { name: "chart-tooltip-value", description: "Tooltip series value." },
    { name: "chart-tooltip-percent", description: "Tooltip share." },
    { name: "chart-tooltip-footer", description: "Tooltip total row." },
    { name: "chart-legend-item", description: "One legend row." },
    { name: "chart-funnel-step", description: "One funnel stage." },
    { name: "chart-sankey-node-label", description: "One Sankey node name." },
    { name: "data-open", description: "Present while the tooltip is shown." },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: [
          "w-*",
          "min-w-*",
          "max-w-*",
          "m-*",
          "order-*",
          "self-*",
          "col-*",
        ],
        lookWith: ["palette"],
      },
    ],
  },
  accessibility: [
    "No keyboard interaction. Screen readers get the Header text and a visually hidden data table; axes, marks, and tooltip are aria-hidden.",
    "Always render Header with a meaningful Title, or the figure has no name.",
  ],
  gotchas: [
    "Aggregate on the server: one ChartStackedDatum per UTC day, up to one year. The chart never buckets.",
    "Plot parts, Legend, and ChartTable throw outside Chart.Root.",
    "Colors follow rank: the largest series gets the first color and the stack bottom. sort={false} colors in your order.",
    'palette="distinct" gives each series its own hue (gray, violet, crimson, sky, teal), for up to five different kinds of things. "related" gives one hue at 100/80/60/40/20% opacity, then the next hue, for variations of one thing. Over five series always render as "related"; at most 25 series.',
    "A series color pins its hue at any rank, for categories with a product-wide meaning; keeping pins consistent across charts is your job. Unpinned series skip pinned hues, two series on one hue split it by opacity, and in related a pin turns the whole ramp. Series sharing a hue stay adjacent, so a pinned series can leave rank order.",
    "Bars scales to the tallest stacked sum, Lines to the largest single value.",
    'The current UTC day is hatched and labeled "Today (so far)" automatically, only after hydration.',
    "An all-zero day is an intentional gap in the bars. Tiny segments keep a 4px minimum, taken from larger ones.",
    "Legend rows read highest to lowest; the tooltip lists the top of the stack first. Percentages are largest-remainder and sum to 100.",
    "Hover is per day column with one shared tooltip; on touch, tap to show and tap outside to dismiss. There is no per-point keyboard focus; keyboard users read the table.",
    "Distribution has no axes or tooltip; the legend carries the numbers.",
    "Funnel and Sankey draw their own legend: do not add Chart.Legend. Funnel stage opacity (40% down to 10%) cannot be overridden; stages render in the given order.",
    "Sankey node keys must be unique across columns. Links connect adjacent columns only; invalid links (unknown keys, backward, non-positive) are dropped silently. Long labels truncate from the start; pass cleaned labels (/user/:id) over raw URLs.",
    "ChartTable replaces Legend; never render both. It needs the optional Mosaic peer, which is why it has its own entry.",
    "loading draws static gray mocks with no layout shift; the empty state keeps the same height. The legend hides when empty; ChartTable stays and shows its own empty message.",
  ],
  patterns: [
    {
      title: "Range presets",
      description:
        "Range presets are app state: swap data from your own control, for example a SegmentedControl.",
      code: `const [range, setRange] = useState<Range>("week");

<Chart className="max-w-4xl" data={DATA_BY_RANGE[range]} series={SERIES}>
  <ChartHeader>
    <ChartTitle>Requests</ChartTitle>
  </ChartHeader>
  <ChartBars />
  <ChartLegend />
</Chart>`,
    },
  ],
})
