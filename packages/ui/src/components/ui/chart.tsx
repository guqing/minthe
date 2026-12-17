import * as React from "react"
import { cn } from "@/lib/cn"

export type ChartTone = 1 | 2 | 3 | 4 | 5

const toneStroke: Record<ChartTone, string> = {
  1: "stroke-chart-1",
  2: "stroke-chart-2",
  3: "stroke-chart-3",
  4: "stroke-chart-4",
  5: "stroke-chart-5",
}

const toneFill: Record<ChartTone, string> = {
  1: "fill-chart-1",
  2: "fill-chart-2",
  3: "fill-chart-3",
  4: "fill-chart-4",
  5: "fill-chart-5",
}

const toneBg: Record<ChartTone, string> = {
  1: "bg-chart-1",
  2: "bg-chart-2",
  3: "bg-chart-3",
  4: "bg-chart-4",
  5: "bg-chart-5",
}

function resolveTone(tone: ChartTone | undefined, index: number): ChartTone {
  if (tone) return tone
  return (((index % 5) + 1) as ChartTone)
}

function formatCompact(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value)
}

function formatPercent(value: number, total: number) {
  if (!Number.isFinite(value) || !Number.isFinite(total) || total <= 0) {
    return "—"
  }
  const percent = Math.round((value / total) * 100)
  return `${percent}%`
}

function ChartEmpty({ children }: { children?: React.ReactNode }) {
  return (
    <div
      data-slot="chart-empty"
      role="status"
      className="flex h-32 w-full items-center justify-center rounded-md border border-dashed border-border text-meta-sm text-muted-foreground"
    >
      {children ?? "No data to display."}
    </div>
  )
}

export interface ChartProps extends Omit<React.ComponentProps<"figure">, "title"> {
  title?: React.ReactNode
  description?: React.ReactNode
}

function Chart({
  title,
  description,
  children,
  className,
  ...props
}: ChartProps) {
  return (
    <figure
      data-slot="chart"
      data-component="chart"
      className={cn(
        "flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4 text-foreground",
        className
      )}
      {...props}
    >
      {title || description ? (
        <figcaption data-slot="chart-header" className="flex flex-col gap-1">
          {title ? (
            <span data-slot="chart-title" className="text-heading-sm">
              {title}
            </span>
          ) : null}
          {description ? (
            <span
              data-slot="chart-description"
              className="text-meta-sm text-muted-foreground"
            >
              {description}
            </span>
          ) : null}
        </figcaption>
      ) : null}
      {children}
    </figure>
  )
}

export type ChartSeries = {
  name: string
  data: number[]
  tone?: ChartTone
}

export type ChartTimeSeriesProps = {
  labels: string[]
  series: ChartSeries[]
  height?: number
  area?: boolean
  showGrid?: boolean
  showLegend?: boolean
  valueFormatter?: (value: number) => string
  ariaLabel?: string
  emptyText?: React.ReactNode
  className?: string
}

const TIME_SERIES_WIDTH = 640
const TIME_SERIES_PADDING = { top: 16, right: 16, bottom: 32, left: 48 }
const TIME_SERIES_TICKS = 4

function ChartTimeSeries({
  labels,
  series,
  height = 220,
  area = false,
  showGrid = true,
  showLegend = true,
  valueFormatter = formatCompact,
  ariaLabel,
  emptyText,
  className,
}: ChartTimeSeriesProps) {
  const validSeries = series.filter((item) => item.data.length > 0)
  const hasData =
    labels.length > 0 &&
    validSeries.length > 0 &&
    validSeries.some((item) => item.data.some((value) => Number.isFinite(value)))

  if (!hasData) {
    return (
      <div
        data-slot="chart-time-series"
        data-component="chart"
        className={cn("flex w-full flex-col gap-2", className)}
      >
        <ChartEmpty>{emptyText}</ChartEmpty>
      </div>
    )
  }

  const allValues = validSeries.flatMap((item) =>
    item.data.filter((value) => Number.isFinite(value))
  )
  let min = Math.min(...allValues)
  let max = Math.max(...allValues)
  if (min > 0) min = 0
  if (min === max) {
    const pad = Math.abs(max) || 1
    min -= pad
    max += pad
  }
  const span = max - min || 1

  const plotWidth = TIME_SERIES_WIDTH - TIME_SERIES_PADDING.left - TIME_SERIES_PADDING.right
  const plotHeight = height - TIME_SERIES_PADDING.top - TIME_SERIES_PADDING.bottom
  const count = labels.length
  const xFor = (index: number) => {
    if (count <= 1) return TIME_SERIES_PADDING.left + plotWidth / 2
    return TIME_SERIES_PADDING.left + (index / (count - 1)) * plotWidth
  }
  const yFor = (value: number) =>
    TIME_SERIES_PADDING.top +
    plotHeight -
    ((value - min) / span) * plotHeight

  const ticks = Array.from({ length: TIME_SERIES_TICKS + 1 }, (_, index) => {
    const ratio = index / TIME_SERIES_TICKS
    return {
      value: min + ratio * span,
      y: TIME_SERIES_PADDING.top + (1 - ratio) * plotHeight,
    }
  })

  const labelStep = count > 8 ? Math.ceil(count / 6) : 1
  const summary =
    ariaLabel ??
    `Time series chart with ${validSeries.length} series over ${count} points`

  return (
    <div
      data-slot="chart-time-series"
      data-component="chart"
      className={cn("flex w-full flex-col gap-2", className)}
    >
      <div data-slot="chart-plot" className="relative w-full">
        <svg
          data-slot="chart-svg"
          viewBox={`0 0 ${TIME_SERIES_WIDTH} ${height}`}
          role="img"
          aria-label={summary}
          className="h-auto w-full overflow-visible"
        >
          <title>{summary}</title>
          {showGrid ? (
            <g data-slot="chart-grid" aria-hidden="true">
              {ticks.map((tick) => (
                <line
                  key={tick.y}
                  data-slot="chart-grid-line"
                  x1={TIME_SERIES_PADDING.left}
                  x2={TIME_SERIES_WIDTH - TIME_SERIES_PADDING.right}
                  y1={tick.y}
                  y2={tick.y}
                  className="stroke-border"
                  strokeWidth={1}
                />
              ))}
            </g>
          ) : null}
          <g data-slot="chart-axis-y" aria-hidden="true">
            {ticks.map((tick) => (
              <text
                key={`y-${tick.y}`}
                data-slot="chart-tick"
                x={TIME_SERIES_PADDING.left - 8}
                y={tick.y + 4}
                textAnchor="end"
                className="fill-muted-foreground text-meta-sm"
              >
                {valueFormatter(tick.value)}
              </text>
            ))}
          </g>
          <g data-slot="chart-axis-x" aria-hidden="true">
            {labels.map((label, index) =>
              index % labelStep === 0 || index === count - 1 ? (
                <text
                  key={`${label}-${index}`}
                  data-slot="chart-tick"
                  x={xFor(index)}
                  y={height - 8}
                  textAnchor={
                    count > 1 && index === count - 1
                      ? "end"
                      : index === 0
                        ? "start"
                        : "middle"
                  }
                  className="fill-muted-foreground text-meta-sm"
                >
                  {label}
                </text>
              ) : null
            )}
          </g>
          {validSeries.map((item, seriesIndex) => {
            const tone = resolveTone(item.tone, seriesIndex)
            const points = labels
              .map((_, index) => {
                const value = item.data[index]
                if (!Number.isFinite(value)) return null
                return { x: xFor(index), y: yFor(value), value, index }
              })
              .filter((point): point is NonNullable<typeof point> => point !== null)
            if (points.length === 0) return null
            const linePath = points
              .map(
                (point, index) =>
                  `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`
              )
              .join(" ")
            const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${(
              TIME_SERIES_PADDING.top + plotHeight
            ).toFixed(2)} L ${points[0].x.toFixed(2)} ${(
              TIME_SERIES_PADDING.top + plotHeight
            ).toFixed(2)} Z`
            return (
              <g
                key={`${item.name}-${seriesIndex}`}
                data-slot="chart-series"
                data-series={item.name}
              >
                {area ? (
                  <path
                    data-slot="chart-area"
                    d={areaPath}
                    fillOpacity={0.14}
                    className={toneFill[tone]}
                  />
                ) : null}
                <path
                  data-slot="chart-line"
                  d={linePath}
                  fill="none"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={toneStroke[tone]}
                />
                {points.length <= 24
                  ? points.map((point) => (
                      <circle
                        key={point.index}
                        data-slot="chart-point"
                        cx={point.x}
                        cy={point.y}
                        r={3}
                        className={cn(toneFill[tone], "stroke-card")}
                        strokeWidth={1.5}
                      >
                        <title>
                          {item.name}: {valueFormatter(point.value)}
                        </title>
                      </circle>
                    ))
                  : null}
              </g>
            )
          })}
        </svg>
      </div>
      {showLegend && validSeries.length > 0 ? (
        <ul
          data-slot="chart-legend"
          className="flex flex-wrap items-center gap-x-4 gap-y-1"
        >
          {validSeries.map((item, index) => (
            <li
              key={`${item.name}-${index}`}
              data-slot="chart-legend-item"
              className="flex items-center gap-1.5 text-meta-sm text-muted-foreground"
            >
              <span
                data-slot="chart-legend-swatch"
                aria-hidden="true"
                className={cn(
                  "size-2.5 rounded-sm",
                  toneBg[resolveTone(item.tone, index)]
                )}
              />
              {item.name}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export type FunnelStage = {
  label: string
  value: number
  tone?: ChartTone
}

export type ChartFunnelProps = {
  stages: FunnelStage[]
  valueFormatter?: (value: number) => string
  ariaLabel?: string
  emptyText?: React.ReactNode
  className?: string
}

const FUNNEL_WIDTH = 640
const FUNNEL_ROW_HEIGHT = 44
const FUNNEL_LABEL_WIDTH = 152
const FUNNEL_VALUE_WIDTH = 112
const FUNNEL_BAR_MAX = 340

function ChartFunnel({
  stages,
  valueFormatter = formatCompact,
  ariaLabel,
  emptyText,
  className,
}: ChartFunnelProps) {
  const visibleStages = stages.filter((stage) => Number.isFinite(stage.value) && stage.value >= 0)
  if (visibleStages.length === 0) {
    return (
      <div
        data-slot="chart-funnel"
        data-component="chart"
        className={cn("flex w-full flex-col gap-2", className)}
      >
        <ChartEmpty>{emptyText}</ChartEmpty>
      </div>
    )
  }

  const firstValue = visibleStages[0]?.value ?? 0
  const denominator = firstValue > 0 ? firstValue : Math.max(1, ...visibleStages.map((stage) => stage.value))
  const height = visibleStages.length * FUNNEL_ROW_HEIGHT + 8
  const summary =
    ariaLabel ??
    `Funnel chart: ${visibleStages
      .map((stage) => `${stage.label} ${valueFormatter(stage.value)}`)
      .join(", ")}`

  return (
    <div
      data-slot="chart-funnel"
      data-component="chart"
      className={cn("flex w-full flex-col", className)}
    >
      <svg
        data-slot="chart-svg"
        viewBox={`0 0 ${FUNNEL_WIDTH} ${height}`}
        role="img"
        aria-label={summary}
        className="h-auto w-full"
      >
        <title>{summary}</title>
        {visibleStages.map((stage, index) => {
          const tone = resolveTone(stage.tone, index)
          const y = index * FUNNEL_ROW_HEIGHT + 4
          const barWidth = Math.max(
            6,
            Math.min(1, stage.value / denominator) * FUNNEL_BAR_MAX
          )
          const conversion = formatPercent(stage.value, firstValue)
          return (
            <g
              key={`${stage.label}-${index}`}
              data-slot="chart-funnel-stage"
              data-stage={index + 1}
            >
              <rect
                data-slot="chart-bar"
                x={0}
                y={y}
                width={FUNNEL_WIDTH}
                height={FUNNEL_ROW_HEIGHT - 8}
                rx={6}
                className="fill-muted"
              />
              <rect
                data-slot="chart-bar-value"
                x={0}
                y={y}
                width={barWidth}
                height={FUNNEL_ROW_HEIGHT - 8}
                rx={6}
                className={toneFill[tone]}
              />
              <text
                data-slot="chart-label"
                x={12}
                y={y + (FUNNEL_ROW_HEIGHT - 8) / 2 + 4}
                className="fill-foreground text-meta-sm"
              >
                {stage.label}
              </text>
              <text
                data-slot="chart-value"
                x={FUNNEL_WIDTH - 4}
                y={y + (FUNNEL_ROW_HEIGHT - 8) / 2 + 4}
                textAnchor="end"
                className="fill-muted-foreground text-meta-sm"
              >
                {valueFormatter(stage.value)} · {conversion}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export type SankeyNode = {
  id: string
  label?: string
  tone?: ChartTone
}

export type SankeyLink = {
  source: string
  target: string
  value: number
  tone?: ChartTone
}

export type ChartSankeyProps = {
  nodes?: SankeyNode[]
  links: SankeyLink[]
  height?: number
  valueFormatter?: (value: number) => string
  ariaLabel?: string
  emptyText?: React.ReactNode
  className?: string
}

const SANKEY_WIDTH = 640
const SANKEY_PADDING = { top: 16, right: 96, bottom: 16, left: 16 }
const SANKEY_NODE_WIDTH = 14
const SANKEY_NODE_GAP = 14
const SANKEY_LINK_MAX_WIDTH = 14

type SankeyLayoutNode = {
  id: string
  label: string
  tone: ChartTone
  layer: number
  x: number
  y: number
  height: number
  weight: number
}

function ChartSankey({
  nodes,
  links,
  height = 260,
  valueFormatter = formatCompact,
  ariaLabel,
  emptyText,
  className,
}: ChartSankeyProps) {
  const validLinks = links.filter(
    (link) =>
      Number.isFinite(link.value) &&
      link.value > 0 &&
      link.source !== link.target
  )

  const nodeMap = new Map<string, SankeyNode>()
  for (const node of nodes ?? []) {
    nodeMap.set(node.id, node)
  }
  for (const link of validLinks) {
    if (!nodeMap.has(link.source)) nodeMap.set(link.source, { id: link.source })
    if (!nodeMap.has(link.target)) nodeMap.set(link.target, { id: link.target })
  }
  const nodeIds = [...nodeMap.keys()]

  if (validLinks.length === 0 || nodeIds.length === 0) {
    return (
      <div
        data-slot="chart-sankey"
        data-component="chart"
        className={cn("flex w-full flex-col gap-2", className)}
      >
        <ChartEmpty>{emptyText}</ChartEmpty>
      </div>
    )
  }

  const incoming = new Map<string, number>()
  const outgoing = new Map<string, number>()
  for (const link of validLinks) {
    outgoing.set(link.source, (outgoing.get(link.source) ?? 0) + link.value)
    incoming.set(link.target, (incoming.get(link.target) ?? 0) + link.value)
  }

  const layers = new Map<string, number>()
  for (const id of nodeIds) {
    layers.set(id, (incoming.get(id) ?? 0) > 0 ? 1 : 0)
  }
  for (let pass = 0; pass < nodeIds.length; pass++) {
    let changed = false
    for (const link of validLinks) {
      const sourceLayer = layers.get(link.source) ?? 0
      const targetLayer = layers.get(link.target) ?? 0
      if (targetLayer < sourceLayer + 1) {
        layers.set(link.target, sourceLayer + 1)
        changed = true
      }
    }
    if (!changed) break
  }
  const maxLayer = Math.max(...nodeIds.map((id) => layers.get(id) ?? 0))
  const layerCount = maxLayer + 1
  const columns: string[][] = Array.from({ length: layerCount }, () => [])
  for (const id of nodeIds) {
    columns[layers.get(id) ?? 0].push(id)
  }

  const plotHeight = height - SANKEY_PADDING.top - SANKEY_PADDING.bottom
  const plotWidth = SANKEY_WIDTH - SANKEY_PADDING.left - SANKEY_PADDING.right
  const columnStep = layerCount > 1 ? plotWidth / (layerCount - 1) : 0

  const layoutNodes = new Map<string, SankeyLayoutNode>()
  columns.forEach((ids, layer) => {
    const weights = ids.map((id) => {
      const node = nodeMap.get(id)!
      const weight = Math.max(
        (incoming.get(id) ?? 0) + (outgoing.get(id) ?? 0),
        0
      )
      return { id, node, weight }
    })
    const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0) || 1
    const availableHeight =
      plotHeight - SANKEY_NODE_GAP * Math.max(0, weights.length - 1)
    let cursor = SANKEY_PADDING.top
    weights.forEach(({ id, node, weight }, index) => {
      const nodeWeight = weight > 0 ? weight : totalWeight / weights.length
      const nodeHeight = Math.max(
        10,
        (nodeWeight / totalWeight) * availableHeight
      )
      layoutNodes.set(id, {
        id,
        label: node.label ?? id,
        tone: resolveTone(node.tone, nodeIds.indexOf(id)),
        layer,
        x: SANKEY_PADDING.left + layer * columnStep,
        y: cursor,
        height: nodeHeight,
        weight: nodeWeight,
      })
      cursor += nodeHeight + SANKEY_NODE_GAP
      void index
    })
  })

  // Scale layers so nodes fit between padding edges even after min-height clamping.
  for (const ids of columns) {
    const columnNodes = ids
      .map((id) => layoutNodes.get(id)!)
      .filter(Boolean)
    if (columnNodes.length === 0) continue
    const contentBottom =
      columnNodes[columnNodes.length - 1].y +
      columnNodes[columnNodes.length - 1].height
    const overflow = contentBottom - (height - SANKEY_PADDING.bottom)
    if (overflow > 0) {
      const scale = Math.max(
        0.35,
        (plotHeight - SANKEY_NODE_GAP * (columnNodes.length - 1)) /
          (plotHeight + overflow - SANKEY_NODE_GAP * (columnNodes.length - 1))
      )
      let cursor = SANKEY_PADDING.top
      for (const node of columnNodes) {
        node.height = Math.max(8, node.height * scale)
        node.y = cursor
        cursor += node.height + SANKEY_NODE_GAP
      }
    }
  }

  const maxLinkValue = Math.max(...validLinks.map((link) => link.value), 1)
  const sourceOffsets = new Map<string, number>()
  const targetOffsets = new Map<string, number>()

  const summary =
    ariaLabel ??
    `Sankey chart with ${nodeIds.length} nodes and ${validLinks.length} links`

  return (
    <div
      data-slot="chart-sankey"
      data-component="chart"
      className={cn("flex w-full flex-col", className)}
    >
      <svg
        data-slot="chart-svg"
        viewBox={`0 0 ${SANKEY_WIDTH} ${height}`}
        role="img"
        aria-label={summary}
        className="h-auto w-full"
      >
        <title>{summary}</title>
        <g data-slot="chart-links" aria-hidden="true">
          {validLinks.map((link, index) => {
            const source = layoutNodes.get(link.source)
            const target = layoutNodes.get(link.target)
            if (!source || !target) return null
            const sourceTotal = outgoing.get(source.id) ?? link.value
            const targetTotal = incoming.get(target.id) ?? link.value
            const sourceUsed = sourceOffsets.get(source.id) ?? 0
            const targetUsed = targetOffsets.get(target.id) ?? 0
            const sourceStart =
              source.y + (sourceUsed / sourceTotal) * source.height
            const targetStart =
              target.y + (targetUsed / targetTotal) * target.height
            const sourceThickness =
              (link.value / sourceTotal) * source.height
            const targetThickness =
              (link.value / targetTotal) * target.height
            sourceOffsets.set(source.id, sourceUsed + link.value)
            targetOffsets.set(target.id, targetUsed + link.value)
            const x0 = source.x + SANKEY_NODE_WIDTH
            const y0 = sourceStart + sourceThickness / 2
            const x1 = target.x
            const y1 = targetStart + targetThickness / 2
            const midX = (x0 + x1) / 2
            const d = `M ${x0.toFixed(2)} ${y0.toFixed(2)} C ${midX.toFixed(2)} ${y0.toFixed(2)}, ${midX.toFixed(2)} ${y1.toFixed(2)}, ${x1.toFixed(2)} ${y1.toFixed(2)}`
            const strokeWidth = Math.max(
              1.5,
              (link.value / maxLinkValue) * SANKEY_LINK_MAX_WIDTH
            )
            const tone = resolveTone(link.tone ?? source.tone, index)
            return (
              <path
                key={`${link.source}-${link.target}-${index}`}
                data-slot="chart-link"
                data-source={link.source}
                data-target={link.target}
                d={d}
                fill="none"
                strokeWidth={strokeWidth}
                strokeOpacity={0.32}
                className={toneStroke[tone]}
              >
                <title>
                  {source.label} → {target.label}: {valueFormatter(link.value)}
                </title>
              </path>
            )
          })}
        </g>
        <g data-slot="chart-nodes">
          {[...layoutNodes.values()].map((node) => {
            const isLastLayer = node.layer === maxLayer
            return (
              <g
                key={node.id}
                data-slot="chart-node"
                data-node={node.id}
                data-layer={node.layer}
              >
                <rect
                  data-slot="chart-node-bar"
                  x={node.x}
                  y={node.y}
                  width={SANKEY_NODE_WIDTH}
                  height={node.height}
                  rx={3}
                  className={toneFill[node.tone]}
                />
                <text
                  data-slot="chart-node-label"
                  x={isLastLayer ? node.x - 8 : node.x + SANKEY_NODE_WIDTH + 8}
                  y={node.y + node.height / 2 + 4}
                  textAnchor={isLastLayer ? "end" : "start"}
                  className="fill-foreground text-meta-sm"
                >
                  {node.label}
                </text>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}

export { Chart, ChartTimeSeries, ChartFunnel, ChartSankey }
