"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type ChartColor = "gray" | "violet" | "crimson" | "sky" | "teal"
export type ChartPalette = "distinct" | "related"
export type ChartPaletteIndex = 0 | 1 | 2 | 3 | 4

export type ChartSeries = {
  key: string
  label: string
  color?: ChartColor
}

export type ChartStackedDatum = {
  date: string
  values: Record<string, number>
}

export type ChartFunnelStage = {
  key: string
  label: string
  value: number
}

export type ChartSankeyNode = {
  key: string
  label: string
  value?: number
  hint?: string
}

export type ChartSankeyColumn = {
  label?: string
  nodes: ChartSankeyNode[]
}

export type ChartSankeyLink = {
  from: string
  to: string
  value: number
}

const COLOR_NAMES: ChartColor[] = ["gray", "violet", "crimson", "sky", "teal"]

type ColorClasses = {
  bg: string
  stroke: string
  fill: string
  linkFill: string
}

const COLOR_CLASSES: Record<ChartColor, ColorClasses> = {
  gray: {
    bg: "bg-icon-special-chart-gray",
    stroke: "stroke-icon-special-chart-gray",
    fill: "fill-icon-special-chart-gray",
    linkFill: "fill-surface-special-gray",
  },
  violet: {
    bg: "bg-icon-special-violet",
    stroke: "stroke-icon-special-violet",
    fill: "fill-icon-special-violet",
    linkFill: "fill-surface-special-violet",
  },
  crimson: {
    bg: "bg-icon-special-crimson",
    stroke: "stroke-icon-special-crimson",
    fill: "fill-icon-special-crimson",
    linkFill: "fill-surface-special-crimson",
  },
  sky: {
    bg: "bg-icon-special-sky",
    stroke: "stroke-icon-special-sky",
    fill: "fill-icon-special-sky",
    linkFill: "fill-surface-special-sky",
  },
  teal: {
    bg: "bg-icon-special-teal",
    stroke: "stroke-icon-special-teal",
    fill: "fill-icon-special-teal",
    linkFill: "fill-surface-special-teal",
  },
}

const RELATED_OPACITY = [1, 0.8, 0.6, 0.4, 0.2]

type ResolvedSeries = ChartSeries & {
  color: ChartColor
  opacity: number
  total: number
}

function computeRankedSeries(
  series: ChartSeries[] | undefined,
  data: ChartStackedDatum[] | undefined,
  palette: ChartPalette,
  paletteIndex: number,
  sort: boolean
): ResolvedSeries[] {
  const list = (series ?? []).map((item) => {
    const total = (data ?? []).reduce((sum, datum) => {
      const value = datum.values[item.key]
      return sum + (Number.isFinite(value) && value > 0 ? value : 0)
    }, 0)
    return { ...item, total }
  })
  if (sort) list.sort((a, b) => b.total - a.total)

  const pinnedHues = new Set(list.map((item) => item.color).filter(Boolean))
  const used = new Set<ChartColor>()
  let nextDistinct = 0

  return list.map((item, rank) => {
    if (palette === "related") {
      const hue = item.color ?? COLOR_NAMES[(paletteIndex + Math.floor(rank / 5)) % 5]
      const opacity = RELATED_OPACITY[rank % 5]
      return { ...item, color: hue, opacity }
    }
    if (item.color) {
      return { ...item, color: item.color, opacity: 1 }
    }
    while (
      nextDistinct < COLOR_NAMES.length &&
      (used.has(COLOR_NAMES[nextDistinct]) ||
        pinnedHues.has(COLOR_NAMES[nextDistinct]))
    ) {
      nextDistinct += 1
    }
    if (nextDistinct < COLOR_NAMES.length) {
      const hue = COLOR_NAMES[nextDistinct]
      used.add(hue)
      nextDistinct += 1
      return { ...item, color: hue, opacity: 1 }
    }
    const hue = COLOR_NAMES[(paletteIndex + Math.floor(rank / 5)) % 5]
    return { ...item, color: hue, opacity: RELATED_OPACITY[rank % 5] }
  })
}

function formatCompact(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value)
}

function percentSplit(values: number[]): number[] {
  const total = values.reduce((sum, value) => sum + Math.max(0, value), 0)
  if (total <= 0) return values.map(() => 0)
  const raw = values.map((value) => (Math.max(0, value) / total) * 100)
  const floors = raw.map(Math.floor)
  let remainder = 100 - floors.reduce((sum, value) => sum + value, 0)
  const order = raw
    .map((value, index) => ({ frac: value - Math.floor(value), index }))
    .sort((a, b) => b.frac - a.frac)
  let cursor = 0
  while (remainder > 0 && order.length > 0) {
    floors[order[cursor % order.length].index] += 1
    remainder -= 1
    cursor += 1
  }
  return floors
}

function niceScale(maxValue: number) {
  if (!Number.isFinite(maxValue) || maxValue <= 0) {
    return { max: 1, step: 0.25 }
  }
  const rough = maxValue / 4
  const exponent = Math.floor(Math.log10(rough))
  const fraction = rough / 10 ** exponent
  let niceFraction: number
  if (fraction < 1.5) niceFraction = 1
  else if (fraction < 3) niceFraction = 2
  else if (fraction < 7) niceFraction = 5
  else niceFraction = 10
  const step = niceFraction * 10 ** exponent
  const max = Math.ceil(maxValue / step) * step
  return { max, step }
}

function dateParts(date: string) {
  const [year, month, day] = date.split("-").map(Number)
  const value = new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1))
  const monthShort = new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "UTC",
  }).format(value)
  const dayNumber = value.getUTCDate()
  return { value, monthShort, dayNumber }
}

function formatDateShort(date: string) {
  const { dayNumber, monthShort } = dateParts(date)
  return `${dayNumber} ${monthShort}`
}

function formatTableCellDate(date: string) {
  const { dayNumber, monthShort } = dateParts(date)
  return `${monthShort} ${dayNumber}`
}

const PLOT_HEIGHT = 255
const SANKEY_PLOT_HEIGHT = 480

type ChartContextValue = {
  data: ChartStackedDatum[]
  series: ChartSeries[]
  ranked: ResolvedSeries[]
  palette: ChartPalette
  paletteIndex: number
  loading: boolean
  empty: React.ReactNode
  stages: ChartFunnelStage[]
  columns: ChartSankeyColumn[]
  links: ChartSankeyLink[]
}

const ChartContext = React.createContext<ChartContextValue | null>(null)

function useChart() {
  const value = React.useContext(ChartContext)
  if (!value) {
    throw new Error("Chart parts must be rendered inside Chart")
  }
  return value
}

export interface ChartRootProps
  extends Omit<React.ComponentProps<"figure">, "title"> {
  data?: ChartStackedDatum[]
  series?: ChartSeries[]
  palette?: ChartPalette
  paletteIndex?: ChartPaletteIndex
  sort?: boolean
  loading?: boolean
  empty?: React.ReactNode
  stages?: ChartFunnelStage[]
  columns?: ChartSankeyColumn[]
  links?: ChartSankeyLink[]
}

function Chart({
  className,
  data,
  series,
  palette = "distinct",
  paletteIndex = 0,
  sort = true,
  loading = false,
  empty = "No data yet.",
  stages = [],
  columns = [],
  links = [],
  style,
  children,
  ...props
}: ChartRootProps) {
  const ranked = React.useMemo(
    () =>
      computeRankedSeries(
        series ?? [],
        data ?? [],
        palette,
        paletteIndex,
        sort
      ),
    [series, data, palette, paletteIndex, sort]
  )

  return (
    <ChartContext.Provider
      value={{
        data: data ?? [],
        series: series ?? [],
        ranked,
        palette,
        paletteIndex,
        loading,
        empty,
        stages,
        columns,
        links,
      }}
    >
      <figure
        data-slot="chart"
        data-component-item="chart"
        data-component="chart"
        style={
          {
            "--chart-card-offset":
              stages.length > 0 || columns.length > 0 ? "220px" : "132px",
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "relative isolate m-0 flex min-w-0 flex-col rounded-box-8 bg-surface-main-surface-1 [--chart-card-radius:var(--corner-box-8)] [print-color-adjust:exact] print:break-inside-avoid forced-colors:border has-data-chart-table:rounded-box-10 has-data-chart-table:bg-surface-main-surface-sunken-1 has-data-chart-table:p-1 has-data-chart-table:[--chart-card-radius:max(calc(var(--corner-box-10)-4px),min(calc(var(--corner-box-10)-2px),8px))] after:pointer-events-none after:absolute after:inset-0 after:rounded-(--chart-card-radius) after:shadow-weak after:content-[''] has-data-chart-table:after:inset-x-1 has-data-chart-table:after:top-1 has-data-chart-table:after:bottom-(--chart-card-offset) has-data-chart-table:before:pointer-events-none has-data-chart-table:before:absolute has-data-chart-table:before:inset-x-1 has-data-chart-table:before:top-1 has-data-chart-table:before:bottom-(--chart-card-offset) has-data-chart-table:before:-z-1 has-data-chart-table:before:rounded-(--chart-card-radius) has-data-chart-table:before:bg-surface-main-surface-1 has-data-chart-table:before:content-[''] w-full",
          className
        )}
        {...props}
      >
        {children}
      </figure>
    </ChartContext.Provider>
  )
}

function ChartHeader({ className, ...props }: React.ComponentProps<"figcaption">) {
  return (
    <figcaption
      data-slot="chart-header"
      data-component-item="chart-header"
      className={cn(
        "flex flex-col items-start gap-5 self-stretch p-4",
        className
      )}
      {...props}
    />
  )
}

function ChartTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="chart-title"
      data-component-item="chart-title"
      className={cn("text-15-bold text-text-main-strong", className)}
      {...props}
    />
  )
}

function ChartLoading() {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className="h-63.75 w-full animate-pulse rounded-box-6 bg-surface-main-surface-sunken-1"
    />
  )
}

function ChartEmpty({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-component-item="chart-empty"
      role="status"
      className="flex h-63.75 w-full items-center justify-center rounded-box-6 bg-surface-main-surface-sunken-1 text-13-regular text-text-main-weak"
    >
      {children}
    </div>
  )
}

function HiddenTable({
  caption,
  head,
  rows,
}: {
  caption: string
  head: string[]
  rows: (string | number)[][]
}) {
  return (
    <div className="sr-only select-none">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell}>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex}>{cell}</th>
                ) : (
                  <td key={cellIndex}>{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Divider() {
  return (
    <div
      data-component-item="divider"
      data-orientation="horizontal"
      role="separator"
      className="mx-(--hairline) py-0 text-stroke-main-base"
    >
      <div
        data-component-item="divider-line"
        className="h-px w-full origin-top scale-y-50 bg-current [print-color-adjust:exact] print:scale-y-100 forced-colors:bg-[CanvasText]"
      />
    </div>
  )
}

function YAxis({
  ticks,
  labels,
  height = PLOT_HEIGHT,
}: {
  ticks: number[]
  labels: string[]
  height?: number
}) {
  return (
    <div
      aria-hidden="true"
      data-component-item="chart-y-axis"
      style={{ height }}
      className="relative shrink-0 font-mono text-13-mono text-text-main-weak select-none"
    >
      {labels.map((label, index) => (
        <span key={index} aria-hidden="true" className="invisible block">
          {label}
        </span>
      ))}
      {labels.map((label, index) => {
        const ratio = labels.length > 1 ? ticks[index] : 0
        const top = height * (1 - ratio) - 10
        return (
          <span
            key={`label-${index}`}
            data-component-item="chart-y-axis-label"
            style={{ top }}
            className="absolute flex h-5 items-center ltr:right-0 rtl:right-0"
          >
            {label}
          </span>
        )
      })}
    </div>
  )
}

function XAxis({ dates }: { dates: string[] }) {
  return (
    <div
      aria-hidden="true"
      data-component-item="chart-x-axis"
      className="relative h-8.5 px-2"
    >
      {dates.map((date, index) => {
        const isEdge = index === 0 || index === dates.length - 1
        const label = isEdge
          ? formatDateShort(date)
          : String(dateParts(date).dayNumber)
        const halfRem = (label.length * 7.8) / 32
        const position = ((index + 0.5) / dates.length) * 100
        return (
          <span
            key={`${date}-${index}`}
            data-component-item="chart-x-axis-label"
            style={{
              left: `clamp(${halfRem}rem, ${position.toFixed(4)}%, calc(100% - ${halfRem}rem))`,
            }}
            className={cn(
              "absolute top-3.5 -translate-x-1/2 font-mono text-13-mono whitespace-nowrap text-text-main-base select-none [unicode-bidi:plaintext]",
              !isEdge && index % 2 === 1 && "hidden @[30rem]:block"
            )}
          >
            {label}
          </span>
        )
      })}
    </div>
  )
}

function ChartTooltip({
  open,
  rows,
  footer,
  style,
  elementRef,
}: {
  open: boolean
  elementRef?: React.Ref<HTMLDivElement>
  rows: {
    label: string
    value: string
    percent: number
    color: ChartColor
    opacity: number
  }[]
  footer: React.ReactNode
  style?: React.CSSProperties
}) {
  return (
    <div
      ref={elementRef}
      aria-hidden="true"
      data-component-item="chart-tooltip"
      data-open={open ? "" : undefined}
      style={style}
      className={cn(
        "pointer-events-none absolute top-0 z-1 w-57.5 max-w-57.5 flex-col rounded-box-6 bg-surface-main-surface-2 [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:rounded-box-6 after:shadow-strong forced-colors:border",
        open ? "flex" : "hidden"
      )}
    >
      <div className="flex flex-col gap-1 py-1">
        {rows.map((row) => (
          <div
            key={row.label}
            data-component-item="chart-tooltip-row"
            className="flex h-6 items-center justify-between gap-1.5 px-2"
          >
            <div className="flex min-w-0 items-center gap-1.5">
              <span
                aria-hidden="true"
                data-component-item="chart-swatch"
                style={row.opacity < 1 ? { opacity: row.opacity } : undefined}
                className={cn(
                  "size-3 shrink-0 rounded-1 forced-color-adjust-none [print-color-adjust:exact]",
                  COLOR_CLASSES[row.color].bg
                )}
              />
              <span
                data-component-item="chart-tooltip-label"
                className="truncate text-13-regular text-text-main-base"
              >
                {row.label}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <span
                data-component-item="chart-tooltip-value"
                className="text-13-bold text-text-main-strong tabular-nums"
              >
                {row.value}
              </span>
              <span
                data-component-item="chart-tooltip-percent"
                className="text-13-regular text-text-main-weak tabular-nums"
              >
                ({row.percent}%)
              </span>
            </div>
          </div>
        ))}
      </div>
      <Divider />
      <div
        data-component-item="chart-tooltip-footer"
        className="rounded-b-box-6 bg-surface-main-surface-1 px-2 py-1 text-13-regular text-text-main-weak tabular-nums"
      >
        {footer}
      </div>
    </div>
  )
}

function useHoverState() {
  const [hover, setHover] = React.useState<{ index: number } | null>(null)
  return { hover, setHover }
}

function positionChartTooltip(
  container: HTMLDivElement | null,
  band: HTMLDivElement | null,
  tooltip: HTMLDivElement | null,
  state: {
    count: number
    index: number | null
    plotHeight: number
    tooltipOffset: number
    tooltipWidth: number
  }
) {
  if (!container || state.index === null) return
  const width = container.offsetWidth
  const height = container.offsetHeight || state.plotHeight
  const unit = width / Math.max(1, state.count)
  if (band) {
    band.style.width = `${unit}px`
    band.style.transform = `translateX(${Math.round(unit * state.index)}px)`
  }
  if (!tooltip) return
  const tipWidth = tooltip.offsetWidth === 0 ? state.tooltipWidth : tooltip.offsetWidth
  const tipHeight = tooltip.offsetHeight
  const center = unit * state.index + unit / 2
  let left = center + state.tooltipOffset
  if (left + tipWidth > width) left = center - state.tooltipOffset - tipWidth
  left = Math.min(Math.max(left, 0), Math.max(0, width - tipWidth))
  tooltip.style.transform = `translate(${Math.round(left)}px, ${Math.round((height - tipHeight) / 2)}px)`
}

function useChartTooltipPosition({
  count,
  plotHeight = PLOT_HEIGHT,
  hover,
  plotRef,
  bandRef,
  tooltipRef,
}: {
  count: number
  plotHeight?: number
  hover: { index: number } | null
  plotRef: React.RefObject<HTMLDivElement | null>
  bandRef: React.RefObject<HTMLDivElement | null>
  tooltipRef: React.RefObject<HTMLDivElement | null>
}) {
  const stateRef = React.useRef({
    count,
    index: hover?.index ?? null,
    plotHeight,
    tooltipOffset: 12,
    tooltipWidth: 230,
  })
  stateRef.current = {
    count,
    index: hover?.index ?? null,
    plotHeight,
    tooltipOffset: 12,
    tooltipWidth: 230,
  }
  React.useLayoutEffect(() => {
    positionChartTooltip(
      plotRef.current,
      bandRef.current,
      tooltipRef.current,
      stateRef.current
    )
  })
  const open = hover !== null
  React.useEffect(() => {
    if (!open) return
    const container = plotRef.current
    if (!container) return
    const observer = new ResizeObserver(() => {
      positionChartTooltip(
        plotRef.current,
        bandRef.current,
        tooltipRef.current,
        stateRef.current
      )
    })
    observer.observe(container)
    if (tooltipRef.current) observer.observe(tooltipRef.current)
    return () => observer.disconnect()
  }, [open, plotRef, bandRef, tooltipRef])
}

function ChartBars({ className, ...props }: React.ComponentProps<"div">) {
  const ctx = useChart()
  const { hover, setHover } = useHoverState()
  const plotRef = React.useRef<HTMLDivElement | null>(null)
  const bandRef = React.useRef<HTMLDivElement | null>(null)
  const tooltipRef = React.useRef<HTMLDivElement | null>(null)
  useChartTooltipPosition({
    count: ctx.data.length,
    hover,
    plotRef,
    bandRef,
    tooltipRef,
  })

  if (ctx.loading) {
    return (
      <div
        data-component-item="chart-bars"
        className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
        {...props}
      >
        <ChartLoading />
      </div>
    )
  }
  if (ctx.data.length === 0) {
    return (
      <div
        data-component-item="chart-bars"
        className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
        {...props}
      >
        <ChartEmpty>{ctx.empty}</ChartEmpty>
      </div>
    )
  }

  const totals = ctx.data.map((datum) =>
    ctx.ranked.reduce((sum, item) => {
      const value = datum.values[item.key]
      return sum + (Number.isFinite(value) && value > 0 ? value : 0)
    }, 0)
  )
  const { max: yMax, step } = niceScale(Math.max(...totals, 0))
  const tickCount = Math.round(yMax / step)
  const ticks = Array.from({ length: tickCount + 1 }, (_, index) => index / tickCount)
  const tickLabels = ticks.map((ratio) => formatCompact(ratio * yMax))
  const hoveredDatum = hover ? ctx.data[hover.index] : undefined
  const hoveredValues = ctx.ranked.map((item) =>
    hoveredDatum
      ? Math.max(0, Number(hoveredDatum.values[item.key] ?? 0) || 0)
      : 0
  )
  const hoveredPercents = percentSplit(hoveredValues)

  return (
    <div
      data-component-item="chart-bars"
      className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
      {...props}
    >
      <div className="flex gap-4.5 rtl:flex-row-reverse">
        <YAxis ticks={ticks} labels={tickLabels} />
        <div className="@container min-w-0 flex-1">
          <div
            ref={plotRef}
            data-component-item="chart-plot"
            style={{ height: PLOT_HEIGHT }}
            className="relative"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              const unit = rect.width / ctx.data.length
              const index = Math.min(
                ctx.data.length - 1,
                Math.max(0, Math.floor((event.clientX - rect.left) / unit))
              )
              setHover({ index })
            }}
            onPointerLeave={() => setHover(null)}
          >
            <div
              ref={bandRef}
              aria-hidden="true"
              style={{ left: 0 }}
              className={cn(
                "pointer-events-none absolute inset-y-0 bg-surface-hover-base [print-color-adjust:exact] forced-colors:border-x forced-colors:border-[Highlight] forced-colors:bg-transparent",
                !hover && "hidden"
              )}
            />
            <div aria-hidden="true" className="absolute inset-0">
              {ticks.map((ratio) => (
                <div
                  key={ratio}
                  style={{ top: `min(${(ratio * 100).toFixed(4)}%, calc(100% - 1px))` }}
                  className="absolute inset-x-0 h-px bg-stroke-main-weak [print-color-adjust:exact] dark:bg-stroke-main-base forced-colors:bg-[CanvasText]"
                />
              ))}
              {ctx.data.map((datum, index) => {
                const sum = totals[index]
                return (
                  <div
                    key={datum.date}
                    style={{
                      left: `${((index + 0.5) / ctx.data.length) * 100}%`,
                      width: `min(1.25rem, calc(${(100 / ctx.data.length) * 0.72}%))`,
                    }}
                    className="absolute inset-y-0 flex -translate-x-1/2 flex-col-reverse forced-color-adjust-none"
                  >
                    {sum > 0
                      ? ctx.ranked.map((item) => {
                          const raw = datum.values[item.key]
                          const value = Number.isFinite(raw) && raw > 0 ? raw : 0
                          if (value <= 0) return null
                          return (
                            <div
                              key={item.key}
                              style={{
                                height: `${(value / yMax) * 100}%`,
                                ...(item.opacity < 1
                                  ? { opacity: item.opacity }
                                  : undefined),
                              }}
                              className={cn(
                                "shrink-0 [print-color-adjust:exact]",
                                COLOR_CLASSES[item.color].bg
                              )}
                            />
                          )
                        })
                      : null}
                  </div>
                )
              })}
            </div>
            <ChartTooltip
              elementRef={tooltipRef}
              open={hover !== null}
              style={{ left: 0 }}
              footer={hoveredDatum ? formatTableCellDate(hoveredDatum.date) : ""}
              rows={ctx.ranked
                .slice()
                .reverse()
                .map((item) => ({
                  label: item.label,
                  value: formatCompact(
                    hoveredDatum
                      ? Math.max(0, Number(hoveredDatum.values[item.key] ?? 0) || 0)
                      : 0
                  ),
                  percent: hoveredPercents[ctx.ranked.indexOf(item)] ?? 0,
                  color: item.color,
                  opacity: item.opacity,
                }))}
            />
          </div>
          <XAxis dates={ctx.data.map((datum) => datum.date)} />
        </div>
      </div>
      <HiddenTable
        caption="Stacked bar chart data"
        head={["Date", ...ctx.ranked.map((item) => item.label)]}
        rows={ctx.data.map((datum) => [
          formatTableCellDate(datum.date),
          ...ctx.ranked.map((item) =>
            Math.max(0, Number(datum.values[item.key] ?? 0) || 0)
          ),
        ])}
      />
    </div>
  )
}

function ChartLines({ className, ...props }: React.ComponentProps<"div">) {
  const ctx = useChart()
  const { hover, setHover } = useHoverState()
  const plotRef = React.useRef<HTMLDivElement | null>(null)
  const bandRef = React.useRef<HTMLDivElement | null>(null)
  const tooltipRef = React.useRef<HTMLDivElement | null>(null)
  useChartTooltipPosition({
    count: ctx.data.length,
    hover,
    plotRef,
    bandRef,
    tooltipRef,
  })

  if (ctx.loading) {
    return (
      <div
        data-component-item="chart-lines"
        className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
        {...props}
      >
        <ChartLoading />
      </div>
    )
  }
  if (ctx.data.length === 0) {
    return (
      <div
        data-component-item="chart-lines"
        className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
        {...props}
      >
        <ChartEmpty>{ctx.empty}</ChartEmpty>
      </div>
    )
  }

  const maxValue = Math.max(
    0,
    ...ctx.data.flatMap((datum) =>
      ctx.ranked.map((item) => Math.max(0, Number(datum.values[item.key] ?? 0) || 0))
    )
  )
  const { max: yMax, step } = niceScale(maxValue)
  const tickCount = Math.round(yMax / step)
  const ticks = Array.from({ length: tickCount + 1 }, (_, index) => index / tickCount)
  const tickLabels = ticks.map((ratio) => formatCompact(ratio * yMax))
  const hoveredDatum = hover ? ctx.data[hover.index] : undefined
  const hoveredValues = ctx.ranked.map((item) =>
    hoveredDatum
      ? Math.max(0, Number(hoveredDatum.values[item.key] ?? 0) || 0)
      : 0
  )
  const hoveredPercents = percentSplit(hoveredValues)

  return (
    <div
      data-component-item="chart-lines"
      className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
      {...props}
    >
      <div className="flex gap-4.5 rtl:flex-row-reverse">
        <YAxis ticks={ticks} labels={tickLabels} />
        <div className="@container min-w-0 flex-1">
          <div
            ref={plotRef}
            data-component-item="chart-plot"
            style={{ height: PLOT_HEIGHT }}
            className="relative"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              const unit = rect.width / ctx.data.length
              const index = Math.min(
                ctx.data.length - 1,
                Math.max(0, Math.floor((event.clientX - rect.left) / unit))
              )
              setHover({ index })
            }}
            onPointerLeave={() => setHover(null)}
          >
            <div
              ref={bandRef}
              aria-hidden="true"
              style={{ left: 0 }}
              className={cn(
                "pointer-events-none absolute inset-y-0 bg-surface-hover-base [print-color-adjust:exact] forced-colors:border-x forced-colors:border-[Highlight] forced-colors:bg-transparent",
                !hover && "hidden"
              )}
            />
            <div aria-hidden="true" className="absolute inset-0">
              {ticks.map((ratio) => (
                <div
                  key={ratio}
                  style={{ top: `min(${(ratio * 100).toFixed(4)}%, calc(100% - 1px))` }}
                  className="absolute inset-x-0 h-px bg-stroke-main-weak [print-color-adjust:exact] dark:bg-stroke-main-base forced-colors:bg-[CanvasText]"
                />
              ))}
              <svg
                aria-hidden="true"
                preserveAspectRatio="none"
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full overflow-visible forced-color-adjust-none"
              >
                {ctx.ranked.map((item) => {
                  const points = ctx.data
                    .map((datum, index) => {
                      const value = Math.max(
                        0,
                        Number(datum.values[item.key] ?? 0) || 0
                      )
                      const x = ((index + 0.5) / ctx.data.length) * 100
                      const y = (1 - value / yMax) * 100
                      return `${x.toFixed(4)},${y.toFixed(4)}`
                    })
                    .join(" ")
                  return (
                    <polyline
                      key={item.key}
                      points={points}
                      strokeOpacity={item.opacity}
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                      className={cn(
                        "fill-none",
                        COLOR_CLASSES[item.color].stroke
                      )}
                    />
                  )
                })}
              </svg>
            </div>
            <ChartTooltip
              elementRef={tooltipRef}
              open={hover !== null}
              style={{ left: 0 }}
              footer={hoveredDatum ? formatTableCellDate(hoveredDatum.date) : ""}
              rows={ctx.ranked
                .slice()
                .reverse()
                .map((item) => ({
                  label: item.label,
                  value: formatCompact(
                    hoveredDatum
                      ? Math.max(0, Number(hoveredDatum.values[item.key] ?? 0) || 0)
                      : 0
                  ),
                  percent: hoveredPercents[ctx.ranked.indexOf(item)] ?? 0,
                  color: item.color,
                  opacity: item.opacity,
                }))}
            />
          </div>
          <XAxis dates={ctx.data.map((datum) => datum.date)} />
        </div>
      </div>
      <HiddenTable
        caption="Line chart data"
        head={["Date", ...ctx.ranked.map((item) => item.label)]}
        rows={ctx.data.map((datum) => [
          formatTableCellDate(datum.date),
          ...ctx.ranked.map((item) =>
            Math.max(0, Number(datum.values[item.key] ?? 0) || 0)
          ),
        ])}
      />
    </div>
  )
}

function ChartDistribution({ className, ...props }: React.ComponentProps<"div">) {
  const ctx = useChart()
  if (ctx.loading) {
    return (
      <div
        data-component-item="chart-distribution"
        className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
        {...props}
      >
        <ChartLoading />
      </div>
    )
  }
  if (ctx.data.length === 0) {
    return (
      <div
        data-component-item="chart-distribution"
        className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
        {...props}
      >
        <ChartEmpty>{ctx.empty}</ChartEmpty>
      </div>
    )
  }

  const totalsBySeries = ctx.ranked.map((item) =>
    ctx.data.reduce((sum, datum) => {
      const value = datum.values[item.key]
      return sum + (Number.isFinite(value) && value > 0 ? value : 0)
    }, 0)
  )
  const total = totalsBySeries.reduce((sum, value) => sum + value, 0)
  const shares = totalsBySeries.map((value) =>
    total > 0 ? (value / total) * 100 : 0
  )

  return (
    <div
      data-component-item="chart-distribution"
      className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="flex h-5 overflow-hidden forced-color-adjust-none [print-color-adjust:exact]"
      >
        {ctx.ranked.map((item, index) => (
          <div
            key={item.key}
            style={{
              width: `${shares[index].toFixed(4)}%`,
              ...(item.opacity < 1 ? { opacity: item.opacity } : undefined),
            }}
            className={COLOR_CLASSES[item.color].bg}
          />
        ))}
      </div>
      <HiddenTable
        caption="Distribution data"
        head={["Date", ...ctx.ranked.map((item) => item.label)]}
        rows={ctx.data.map((datum) => [
          formatTableCellDate(datum.date),
          ...ctx.ranked.map((item) =>
            Math.max(0, Number(datum.values[item.key] ?? 0) || 0)
          ),
        ])}
      />
    </div>
  )
}

function ChartLegend({ className, ...props }: React.ComponentProps<"div">) {
  const ctx = useChart()
  if (ctx.ranked.length === 0) return null
  const totals = ctx.ranked.map((item) =>
    ctx.data.reduce((sum, datum) => {
      const value = datum.values[item.key]
      return sum + (Number.isFinite(value) && value > 0 ? value : 0)
    }, 0)
  )
  const percents = percentSplit(totals)
  const columns = ctx.ranked.length > 2 ? 3 : 2
  const wide = columns === 3 ? "@2xl" : "@[30rem]"
  return (
    <div
      data-component-item="chart-legend"
      className={cn(
        "@container mt-auto overflow-hidden rounded-b-(--chart-card-radius,var(--corner-box-8)) bg-surface-main-surface-0 [print-color-adjust:exact]",
        className
      )}
      {...props}
    >
      <Divider />
      <ul
        data-component-item="chart-legend-list"
        className={cn(
          "relative m-0 grid list-none grid-cols-1 p-0",
          columns === 2
            ? "@[30rem]:grid-cols-2 after:absolute after:start-[round(50%,1px)] after:-top-(--hairline) after:bottom-(--hairline) after:hidden after:w-(--hairline) after:bg-stroke-main-base after:content-[''] @[30rem]:after:block print:after:w-px forced-colors:after:bg-[CanvasText]"
            : "@2xl:grid-cols-3 before:absolute before:start-[round(33.3333%,1px)] before:-top-(--hairline) before:bottom-(--hairline) before:z-1 before:hidden before:w-(--hairline) before:bg-stroke-main-base before:content-[''] @2xl:before:block print:before:w-px forced-colors:before:bg-[CanvasText] after:absolute after:start-[round(66.6667%,1px)] after:-top-(--hairline) after:bottom-(--hairline) after:z-1 after:hidden after:w-(--hairline) after:bg-stroke-main-base after:content-[''] @2xl:after:block print:after:w-px forced-colors:after:bg-[CanvasText]"
        )}
      >
        {ctx.ranked.map((item, index) => (
          <li
            key={item.key}
            data-component-item="chart-legend-item"
            className={cn(
              "relative flex items-start justify-between gap-3 bg-surface-main-surface-0 px-4 py-1.5",
              index > 0 &&
                "before:absolute before:inset-x-(--hairline) before:top-0 before:h-(--hairline) before:bg-stroke-main-base before:content-[''] print:before:h-px forced-colors:before:bg-[CanvasText]",
              index > 0 && (columns === 2 ? "@[30rem]:before:hidden" : "@2xl:before:hidden")
            )}
          >
            <span className="flex min-w-0 items-start gap-1.5">
              <span
                aria-hidden="true"
                data-component-item="chart-swatch"
                style={item.opacity < 1 ? { opacity: item.opacity } : undefined}
                className={cn(
                  "mt-1 size-3 shrink-0 rounded-1 forced-color-adjust-none [print-color-adjust:exact]",
                  COLOR_CLASSES[item.color].bg
                )}
              />
              <span
                data-component-item="chart-legend-item-label"
                className="truncate text-13-regular text-text-main-base"
              >
                {item.label}
              </span>
            </span>
            <span className="flex shrink-0 gap-1">
              <span
                data-component-item="chart-legend-item-value"
                className="text-13-bold text-text-main-strong tabular-nums"
              >
                {formatCompact(totals[index])}
              </span>
              <span
                data-component-item="chart-legend-item-percent"
                className="text-13-regular text-text-main-weak tabular-nums"
              >
                {percents[index]}%
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function funnelPath(
  heights: number[],
  width: number,
  height: number,
  padX: number,
  radius: number
) {
  const center = height / 2
  const n = heights.length
  const stageWidth = width / n
  const half = (index: number) => heights[index] / 2
  const xStart = padX
  const xEnd = width - padX
  const boundaryX = (index: number) => index * stageWidth

  const topAt = (stage: number) => center - half(Math.min(stage, n - 1))
  const bottomAt = (stage: number) => center + half(Math.min(stage, n - 1))

  const firstLeftX = xStart
  const secondX = boundaryX(1)
  const lastTop = topAt(n - 1)
  const lastBottom = bottomAt(n - 1)
  void secondX

  const parts: string[] = []
  parts.push(`M ${firstLeftX} ${center - half(0) + radius}`)
  parts.push(
    `A ${radius} ${radius} 0 0 1 ${firstLeftX + radius} ${topAt(0)}`
  )
  for (let stage = 1; stage < n; stage += 1) {
    parts.push(`L ${boundaryX(stage)} ${topAt(stage)}`)
  }
  parts.push(`L ${xEnd - radius} ${lastTop}`)
  parts.push(`A ${radius} ${radius} 0 0 1 ${xEnd} ${lastTop + radius}`)
  parts.push(`L ${xEnd} ${lastBottom - radius}`)
  parts.push(`A ${radius} ${radius} 0 0 1 ${xEnd - radius} ${lastBottom}`)
  for (let stage = n - 1; stage >= 1; stage -= 1) {
    parts.push(`L ${boundaryX(stage)} ${bottomAt(stage)}`)
  }
  parts.push(`L ${firstLeftX + radius} ${bottomAt(0)}`)
  parts.push(`A ${radius} ${radius} 0 0 1 ${firstLeftX} ${center + half(0) - radius}`)
  parts.push("Z")
  void secondX
  return parts.join(" ")
}

function ChartFunnel({
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> & { "aria-label": string }) {
  const ctx = useChart()
  const { hover, setHover } = useHoverState()
  const plotRef = React.useRef<HTMLDivElement | null>(null)
  const bandRef = React.useRef<HTMLDivElement | null>(null)
  const tooltipRef = React.useRef<HTMLDivElement | null>(null)
  const stages = ctx.stages
  useChartTooltipPosition({
    count: stages.length,
    hover,
    plotRef,
    bandRef,
    tooltipRef,
  })
  const color = COLOR_NAMES[ctx.paletteIndex] ?? "gray"

  if (ctx.loading) {
    return (
      <div
        data-component-item="chart-funnel"
        className={cn("flex min-w-0 flex-1 flex-col self-stretch", className)}
        {...props}
      >
        <div className="p-4">
          <ChartLoading />
        </div>
      </div>
    )
  }
  if (stages.length === 0) {
    return (
      <div
        data-component-item="chart-funnel"
        className={cn("flex min-w-0 flex-1 flex-col self-stretch", className)}
        {...props}
      >
        <div className="p-4">
          <ChartEmpty>{ctx.empty}</ChartEmpty>
        </div>
      </div>
    )
  }

  const firstValue = stages[0]?.value ?? 0
  const maxStageValue = Math.max(1, ...stages.map((stage) => stage.value))
  const maxHeight = PLOT_HEIGHT * 0.832
  const heights = stages.map((stage) =>
    Math.max(2, (Math.max(0, stage.value) / maxStageValue) * maxHeight)
  )
  const path = funnelPath(heights, 1000, PLOT_HEIGHT, 20, 8)
  const hoveredStage = hover ? stages[hover.index] : undefined
  const previousValue =
    hover && hover.index > 0 ? stages[hover.index - 1]?.value ?? 0 : 0
  const tooltipRows = hoveredStage
    ? [
        {
          label: "Converted",
          value: formatCompact(hoveredStage.value),
          percent: firstValue > 0 ? Math.round((hoveredStage.value / firstValue) * 100) : 0,
          color,
          opacity: 1,
        },
        {
          label: "Dropped",
          value: formatCompact(Math.max(0, previousValue - hoveredStage.value)),
          percent: previousValue > 0
            ? Math.round(
                (Math.max(0, previousValue - hoveredStage.value) / previousValue) * 100
              )
            : 0,
          color: "gray" as ChartColor,
          opacity: 1,
        },
      ]
    : []
  const legendStepLabel = (index: number) => index + 1

  return (
    <div
      data-component-item="chart-funnel"
      className={cn("flex min-w-0 flex-1 flex-col self-stretch", className)}
      {...props}
    >
      <div className="p-4">
        <div
          ref={plotRef}
          data-component-item="chart-plot"
          style={{ height: PLOT_HEIGHT }}
          className="relative"
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect()
            const unit = rect.width / stages.length
            const index = Math.min(
              stages.length - 1,
              Math.max(0, Math.floor((event.clientX - rect.left) / unit))
            )
            setHover({ index })
          }}
          onPointerLeave={() => setHover(null)}
        >
          <div
            ref={bandRef}
            aria-hidden="true"
            style={{ left: 0 }}
            className={cn(
              "pointer-events-none absolute inset-y-0 bg-surface-hover-base [print-color-adjust:exact] forced-colors:border-x forced-colors:border-[Highlight] forced-colors:bg-transparent",
              !hover && "hidden"
            )}
          />
          <div aria-hidden="true" className="absolute inset-0">
            {[25, 50, 75].map((top) => (
              <div
                key={top}
                style={{ top: `${top}%` }}
                className="absolute inset-x-0 h-px bg-stroke-main-weak [print-color-adjust:exact] dark:bg-stroke-main-base forced-colors:bg-[CanvasText]"
              />
            ))}
            {stages.slice(1).map((stage, index) => (
              <div
                key={stage.key}
                style={{ left: `${((index + 1) / stages.length) * 100}%` }}
                className="absolute inset-y-0 w-px -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,currentColor_0_6px,transparent_6px_12px)] bg-size-[100%_calc(round(down,100%-6px,12px)+6px)] bg-center bg-no-repeat text-stroke-main-strong [print-color-adjust:exact] forced-colors:w-0 forced-colors:border-s forced-colors:border-dashed forced-colors:bg-none"
              />
            ))}
          </div>
          <svg
              aria-label={ariaLabel}
              fill="none"
              preserveAspectRatio="none"
              role="img"
              viewBox="0 0 1000 255"
              className="absolute inset-0 size-full forced-color-adjust-none [print-color-adjust:exact]"
            >
              <defs>
                {stages.map((stage, index) => (
                  <clipPath key={stage.key} id={`chart-funnel-${index}`}>
                    <rect
                      height="255"
                      width={1000 / stages.length}
                      x={(1000 / stages.length) * index}
                      y="0"
                    />
                  </clipPath>
                ))}
              </defs>
              {stages.map((stage, index) => {
                const opacity = Number(
                  (
                    0.4 -
                    (index / Math.max(1, stages.length - 1)) * 0.3
                  ).toFixed(2)
                )
                return (
                  <g key={stage.key} clipPath={`url(#chart-funnel-${index})`}>
                    <path
                      d={path}
                      fillOpacity={opacity}
                      className={COLOR_CLASSES[color].fill}
                    />
                  </g>
                )
              })}
            </svg>
          <ChartTooltip
            elementRef={tooltipRef}
            open={hover !== null}
            style={{ left: 0 }}
            footer={hoveredStage?.label ?? ""}
            rows={tooltipRows}
          />
        </div>
      </div>
      <div
        data-component-item="chart-legend"
        className="@container mt-auto overflow-hidden rounded-b-(--chart-card-radius,var(--corner-box-8)) bg-surface-main-surface-0 [print-color-adjust:exact]"
      >
        <Divider />
        <ul
          data-component-item="chart-legend-list"
          className={cn(
            "relative m-0 grid list-none grid-cols-1 p-0",
            stages.length === 3 &&
              "@2xl:grid-cols-3 before:absolute before:start-[round(33.3333%,1px)] before:-top-(--hairline) before:bottom-(--hairline) before:z-1 before:hidden before:w-(--hairline) before:bg-stroke-main-base before:content-[''] @2xl:before:block print:before:w-px forced-colors:before:bg-[CanvasText] after:absolute after:start-[round(66.6667%,1px)] after:-top-(--hairline) after:bottom-(--hairline) after:z-1 after:hidden after:w-(--hairline) after:bg-stroke-main-base after:content-[''] @2xl:after:block print:after:w-px forced-colors:after:bg-[CanvasText]",
            stages.length === 2 && "@[30rem]:grid-cols-2"
          )}
        >
          {stages.map((stage, index) => {
            const percent =
              firstValue > 0 ? Math.round((stage.value / firstValue) * 100) : 0
            return (
              <li
                key={stage.key}
                data-component-item="chart-legend-item"
                className={cn(
                  "relative flex items-start justify-between gap-3 bg-surface-main-surface-0 px-4 py-1.5",
                  index > 0 &&
                    `before:absolute before:inset-x-(--hairline) before:top-0 before:h-(--hairline) before:bg-stroke-main-base before:content-[''] print:before:h-px forced-colors:before:bg-[CanvasText] ${stages.length === 3 ? "@2xl:before:hidden" : "@[30rem]:before:hidden"}`
                )}
              >
                <span className="flex min-w-0 items-start gap-1.5">
                  <span
                    data-component-item="chart-funnel-step"
                    className="mt-px flex size-4.5 shrink-0 items-center justify-center rounded-4 bg-surface-special-gray text-13-bold text-text-special-gray tabular-nums [print-color-adjust:exact]"
                  >
                    {legendStepLabel(index)}
                  </span>
                  <span
                    data-component-item="chart-legend-item-label"
                    className="truncate text-13-regular text-text-main-base"
                  >
                    {stage.label}
                  </span>
                </span>
                <span className="flex shrink-0 gap-1">
                  <span
                    data-component-item="chart-legend-item-value"
                    className="text-13-bold text-text-main-strong tabular-nums"
                  >
                    {formatCompact(stage.value)}
                  </span>
                  <span
                    data-component-item="chart-legend-item-percent"
                    className="text-13-regular text-text-main-weak tabular-nums"
                  >
                    {percent}%
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function ChartSankey({
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> & { "aria-label": string }) {
  const ctx = useChart()
  const columns = ctx.columns
  const links = ctx.links
  const color = COLOR_NAMES[ctx.paletteIndex] ?? "gray"

  if (ctx.loading) {
    return (
      <div
        data-component-item="chart-sankey"
        className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
        {...props}
      >
        <ChartLoading />
      </div>
    )
  }

  const nodeMap = new Map<string, ChartSankeyNode & { col: number }>()
  columns.forEach((column, colIndex) => {
    column.nodes.forEach((node) => {
      nodeMap.set(node.key, { ...node, col: colIndex })
    })
  })
  const validLinks = links.filter(
    (link) =>
      link.value > 0 &&
      nodeMap.has(link.from) &&
      nodeMap.has(link.to) &&
      nodeMap.get(link.to)!.col === nodeMap.get(link.from)!.col + 1
  )

  if (columns.length === 0 || validLinks.length === 0) {
    return (
      <div
        data-component-item="chart-sankey"
        className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
        {...props}
      >
        <ChartEmpty>{ctx.empty}</ChartEmpty>
      </div>
    )
  }

  const incoming = new Map<string, number>()
  const outgoing = new Map<string, number>()
  for (const link of validLinks) {
    outgoing.set(link.from, (outgoing.get(link.from) ?? 0) + link.value)
    incoming.set(link.to, (incoming.get(link.to) ?? 0) + link.value)
  }
  const nodeFlow = (key: string) =>
    Math.max(incoming.get(key) ?? 0, outgoing.get(key) ?? 0)
  const colTotals = columns.map((column) =>
    column.nodes.reduce((sum, node) => sum + nodeFlow(node.key), 0)
  )
  const maxTotal = Math.max(1, ...colTotals)
  const count = columns.length
  const nodeWidthPx = 4
  const gap = 32
  const plotHeight = SANKEY_PLOT_HEIGHT
  const xPercent = (col: number) => (col / count) * 100

  const layout = new Map<
    string,
    {
      top: number
      height: number
      label: string
      value: number
      col: number
      flow: number
    }
  >()
  columns.forEach((column, colIndex) => {
    const total = colTotals[colIndex]
    const available = plotHeight - gap * Math.max(0, column.nodes.length - 1)
    const scale = total > 0 ? available / total : 0
    let cursor = 0
    column.nodes.forEach((node) => {
      const flow = nodeFlow(node.key)
      const height = flow * scale
      layout.set(node.key, {
        top: cursor,
        height,
        label: node.label,
        value: node.value ?? flow,
        col: colIndex,
        flow,
      })
      cursor += height + gap
    })
  })

  const sourceOffsets = new Map<string, number>()
  const targetOffsets = new Map<string, number>()
  const linkPaths = validLinks.map((link) => {
    const source = layout.get(link.from)!
    const target = layout.get(link.to)!
    const sourceTotal = outgoing.get(link.from) ?? link.value
    const targetTotal = incoming.get(link.to) ?? link.value
    const sourceUsed = sourceOffsets.get(link.from) ?? 0
    const targetUsed = targetOffsets.get(link.to) ?? 0
    const sourceTop = source.top + (sourceUsed / sourceTotal) * source.height
    const targetTop = target.top + (targetUsed / targetTotal) * target.height
    sourceOffsets.set(link.from, sourceUsed + link.value)
    targetOffsets.set(link.to, targetUsed + link.value)
    const sourceThickness = (link.value / sourceTotal) * source.height
    const targetThickness = (link.value / targetTotal) * target.height
    const x0 = xPercent(source.col) * 10
    const x1 = xPercent(target.col) * 10
    const midX = (x0 + x1) / 2
    const y0 = sourceTop
    const y1 = targetTop
    const d = (scale: number) => {
      const sTop = y0 * scale
      const sBottom = (y0 + sourceThickness) * scale
      const tTop = y1 * scale
      const tBottom = (y1 + targetThickness) * scale
      return `M${x0} ${sTop} C${midX} ${sTop} ${midX} ${tTop} ${x1} ${tTop} L${x1} ${tBottom} C${midX} ${tBottom} ${midX} ${sBottom} ${x0} ${sBottom} Z`
    }
    return { link, d: d(SANKEY_PLOT_HEIGHT / plotHeight) }
  })

  const tableRows = validLinks.map((link) => {
    const source = nodeMap.get(link.from)!
    const target = nodeMap.get(link.to)!
    const sourceTotal = outgoing.get(link.from) ?? 1
    const share = Math.round((link.value / sourceTotal) * 100)
    return [
      source.label,
      target.label,
      formatCompact(link.value),
      `${share}%`,
    ]
  })

  return (
    <div
      data-component-item="chart-sankey"
      className={cn("flex min-w-0 flex-col self-stretch p-4", className)}
      {...props}
    >
      <div
        data-component-item="chart-plot"
        style={{ height: "30rem" }}
        className="relative"
      >
        <svg
          aria-hidden="true"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1000 480"
          className="absolute inset-0 size-full forced-color-adjust-none [print-color-adjust:exact]"
        >
          {linkPaths.map(({ link, d }, index) => (
            <path
              key={`${link.from}-${link.to}-${index}`}
              d={d}
              className={cn(
                "pointer-events-none transition-[fill,opacity] duration-100 ease-out motion-reduce:transition-none",
                COLOR_CLASSES[color].linkFill
              )}
            />
          ))}
          {linkPaths.map(({ link, d }, index) => (
            <g key={`hit-${link.from}-${link.to}-${index}`}>
              <path d={d} fill="transparent" style={{ pointerEvents: "fill" }} />
            </g>
          ))}
        </svg>
        {[...layout.entries()].map(([key, node]) => (
          <div
            key={key}
            style={{
              height: `${(node.height / SANKEY_PLOT_HEIGHT) * 30}rem`,
              left: `calc(${xPercent(node.col)}% - 0.125rem)`,
              top: `${(node.top / SANKEY_PLOT_HEIGHT) * 30}rem`,
              width: "0.25rem",
            }}
            className={cn(
              "absolute rounded-full forced-color-adjust-none [print-color-adjust:exact]",
              COLOR_CLASSES[color].bg
            )}
          />
        ))}
        {[...layout.entries()].map(([key, node]) => (
          <div
            key={`label-${key}`}
            data-component-item="chart-sankey-node-label"
            style={{
              left: `calc(${xPercent(node.col)}% + 0.75rem)`,
              top: `${(node.top / SANKEY_PLOT_HEIGHT) * 30}rem`,
              width: `calc(${100 / count}% - 1.75rem)`,
            }}
            className="absolute flex flex-col gap-1"
          >
            <span
              data-component-item="chart-sankey-node-name"
              className="truncate text-left text-13-regular text-text-main-base [direction:rtl]"
            >
              {`\u2068${node.label}\u2069`}
            </span>
            <span className="flex items-baseline gap-1">
              <span
                data-component-item="chart-sankey-node-value"
                className="text-13-bold text-text-main-strong tabular-nums"
              >
                {formatCompact(node.value)}
              </span>
            </span>
          </div>
        ))}
      </div>
      <HiddenTable
        caption={ariaLabel}
        head={["From", "To", "Flow", "Share of outflow"]}
        rows={tableRows}
      />
    </div>
  )
}

function ChartTable({
  label,
  title = "Source",
  className,
  ...props
}: React.ComponentProps<"table"> & { label: string; title?: string }) {
  const ctx = useChart()
  const [firstSeries, ...rest] = ctx.ranked
  return (
    <div
      data-component-item="chart-table"
      className={cn("p-4", className)}
    >
      <table className="w-full text-13-regular" {...props}>
        <thead>
          <tr className="text-text-main-base">
            <th className="py-1 text-left font-normal">{title}</th>
            <th className="py-1 text-right font-medium">{label}</th>
          </tr>
        </thead>
        <tbody>
          {ctx.data.map((datum) => (
            <tr key={datum.date}>
              <th className="py-1 text-left font-normal text-text-main-base">
                {formatTableCellDate(datum.date)}
              </th>
              <td className="py-1 text-right tabular-nums text-text-main-strong">
                {formatCompact(
                  Math.max(0, Number(datum.values[firstSeries?.key ?? ""] ?? 0) || 0)
                )}
              </td>
            </tr>
          ))}
        </tbody>
        <caption className="sr-only">{label}</caption>
      </table>
      <span className="sr-only">{rest.map((item) => item.label).join(", ")}</span>
    </div>
  )
}

const ChartRoot = Chart

const ChartNamespace = Object.assign(Chart, {
  Root: Chart,
  Bars: ChartBars,
  Distribution: ChartDistribution,
  Funnel: ChartFunnel,
  Header: ChartHeader,
  Legend: ChartLegend,
  Lines: ChartLines,
  Sankey: ChartSankey,
  Title: ChartTitle,
})

export {
  ChartNamespace as Chart,
  ChartBars,
  ChartDistribution,
  ChartFunnel,
  ChartHeader,
  ChartLegend,
  ChartLines,
  ChartRoot,
  ChartSankey,
  ChartTable,
  ChartTitle,
}
