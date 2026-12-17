"use client"

import * as React from "react"
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  BookOpen,
  Calendar,
  ChevronDown,
  Download,
  Filter,
  Home,
  Minus,
  Search,
  Sparkles,
  ThumbsUp,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Chart,
  ChartHeader,
  ChartLines,
  ChartTitle,
  type ChartSeries,
  type ChartStackedDatum,
} from "@/components/ui/chart"
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/ui/menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type AnalyticsSection =
  | "traffic"
  | "rankings"
  | "assistant"
  | "search"
  | "automations"
  | "feedback"

const SECTIONS: { id: AnalyticsSection; label: string; icon: React.ReactNode }[] = [
  { id: "traffic", label: "Traffic", icon: <BarChart3 aria-hidden="true" /> },
  { id: "rankings", label: "Rankings", icon: <BookOpen aria-hidden="true" /> },
  { id: "assistant", label: "Assistant", icon: <Sparkles aria-hidden="true" /> },
  { id: "search", label: "Search", icon: <Search aria-hidden="true" /> },
  { id: "automations", label: "Automations", icon: <Zap aria-hidden="true" /> },
  { id: "feedback", label: "Feedback", icon: <ThumbsUp aria-hidden="true" /> },
]

const DATE_PRESETS = [
  "Today",
  "Yesterday",
  "Last 7 days",
  "Last 14 days",
  "Last 30 days",
  "Last 90 days",
  "This month",
  "Year to date",
  "All time",
]

const PAGE_FILTERS = [
  { value: "all", label: "All pages" },
  { value: "/", label: "/" },
  { value: "/quickstart", label: "/quickstart" },
]

export type AnalyticsTrend = "up" | "down" | "neutral"

export interface AnalyticsStatCardProps {
  label: string
  value: React.ReactNode
  change?: string
  trend?: AnalyticsTrend
  className?: string
}

function AnalyticsStatCard({
  label,
  value,
  change,
  trend = "neutral",
  className,
}: AnalyticsStatCardProps) {
  const TrendIcon =
    trend === "up" ? ArrowUp : trend === "down" ? ArrowDown : Minus
  const badgeVariant =
    trend === "up" ? "success" : trend === "down" ? "destructive" : "secondary"

  return (
    <div
      data-slot="analytics-stat"
      className={cn(
        "flex flex-col gap-1 bg-card px-4 py-3",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="text-subheading tabular-nums text-foreground">
          {value}
        </span>
        {change ? (
          <Badge variant={badgeVariant} size="small" className="gap-0.5">
            <TrendIcon aria-hidden="true" />
            {change}
          </Badge>
        ) : null}
      </div>
      <span className="text-meta-sm text-muted-foreground">{label}</span>
    </div>
  )
}

function AnalyticsStatGroup({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="analytics-stat-group"
      className={cn(
        "grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-px overflow-hidden rounded-lg border border-border bg-border",
        className
      )}
    >
      {children}
    </div>
  )
}

export interface AnalyticsEmptyStateProps {
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
}

function AnalyticsEmptyState({
  title,
  description,
  className,
}: AnalyticsEmptyStateProps) {
  return (
    <div
      data-slot="analytics-empty-state"
      role="status"
      className={cn(
        "flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border px-4 py-8 text-center",
        className
      )}
    >
      <p className="text-body text-foreground">{title}</p>
      {description ? (
        <p className="text-meta-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}

function AnalyticsPanel({
  title,
  children,
  action,
  className,
  ...props
}: React.ComponentProps<"section"> & {
  title: React.ReactNode
  action?: React.ReactNode
}) {
  const headingId = React.useId()
  return (
    <section
      data-slot="analytics-panel"
      aria-labelledby={headingId}
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border bg-card p-4 shadow-weak",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id={headingId} className="text-label text-foreground">
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  )
}

function AnalyticsSectionHeading({
  headingId,
  title,
  children,
}: {
  headingId: string
  title: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 id={headingId} className="text-label text-foreground">
        {title}
      </h2>
      {children}
    </div>
  )
}

const TRAFFIC_DATES = [
  "2026-10-20",
  "2026-10-23",
  "2026-10-26",
  "2026-10-29",
  "2026-11-01",
  "2026-11-05",
  "2026-11-09",
  "2026-11-12",
  "2026-11-15",
  "2026-11-18",
]

const TRAFFIC_HUMANS = [0, 0, 0, 0, 0, 0, 0, 4, 0, 0]
const TRAFFIC_AGENTS = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
const ASSISTANT_ANSWERED = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

const TRAFFIC_SERIES: ChartSeries[] = [
  { key: "humans", label: "Humans" },
  { key: "agents", label: "Agents" },
]

const TRAFFIC_DATA: ChartStackedDatum[] = TRAFFIC_DATES.map((date, index) => ({
  date,
  values: {
    humans: TRAFFIC_HUMANS[index] ?? 0,
    agents: TRAFFIC_AGENTS[index] ?? 0,
  },
}))

const ASSISTANT_SERIES: ChartSeries[] = [
  { key: "answered", label: "Answered" },
  { key: "unanswered", label: "Unanswered" },
]

const ASSISTANT_DATA: ChartStackedDatum[] = TRAFFIC_DATES.map((date, index) => ({
  date,
  values: {
    answered: ASSISTANT_ANSWERED[index] ?? 0,
    unanswered: 0,
  },
}))

export interface AnalyticsScreenProps {
  defaultSection?: AnalyticsSection
  defaultPageFilter?: string
  defaultDateRange?: string
  onSectionChange?: (section: AnalyticsSection) => void
  onPageFilterChange?: (page: string) => void
  onDateRangeChange?: (range: string) => void
  onExport?: (state: { page: string; dateRange: string }) => void
  onSetupRouting?: () => void
  className?: string
}

function AnalyticsScreen({
  defaultSection = "traffic",
  defaultPageFilter = "all",
  defaultDateRange = "Last 30 days",
  onSectionChange,
  onPageFilterChange,
  onDateRangeChange,
  onExport,
  onSetupRouting,
  className,
}: AnalyticsScreenProps) {
  const [activeSection, setActiveSection] =
    React.useState<AnalyticsSection>(defaultSection)
  const [pageFilter, setPageFilter] = React.useState(defaultPageFilter)
  const [dateRange, setDateRange] = React.useState(defaultDateRange)
  const [dateMenuOpen, setDateMenuOpen] = React.useState(false)
  const [filterMenuOpen, setFilterMenuOpen] = React.useState(false)
  const [rankingMetric, setRankingMetric] = React.useState("human")
  const [exportStatus, setExportStatus] = React.useState("")
  const uid = React.useId()
  const sectionRefs = React.useRef<
    Record<AnalyticsSection, HTMLElement | null>
  >({
    traffic: null,
    rankings: null,
    assistant: null,
    search: null,
    automations: null,
    feedback: null,
  })
  const sectionId = (section: AnalyticsSection) => `${uid}-${section}`
  const headingId = (section: AnalyticsSection) =>
    `${uid}-${section}-heading`

  const handleSectionClick = (section: AnalyticsSection) => {
    setActiveSection(section)
    onSectionChange?.(section)
    sectionRefs.current[section]?.scrollIntoView?.({
      behavior: "smooth",
      block: "start",
    })
  }

  const handleExport = () => {
    setExportStatus("CSV export started")
    onExport?.({ page: pageFilter, dateRange })
  }

  const activePageLabel =
    PAGE_FILTERS.find((item) => item.value === pageFilter)?.label ?? pageFilter

  return (
    <div
      data-slot="analytics-screen"
      data-component="analytics-screen"
      className={cn(
        "flex h-full min-h-[560px] w-full overflow-hidden bg-background text-foreground",
        className
      )}
    >
      <div
        data-slot="analytics-rail"
        aria-hidden="true"
        className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-border bg-rail py-3 sm:flex"
      >
        <span className="flex size-8 items-center justify-center rounded-md text-icon [&_svg]:size-4">
          <Home aria-hidden="true" />
        </span>
        <span className="flex size-8 items-center justify-center rounded-md bg-card text-foreground shadow-weak [&_svg]:size-4">
          <BarChart3 aria-hidden="true" />
        </span>
      </div>

      <aside
        data-slot="analytics-sidebar"
        aria-label="Analytics"
        className="flex w-[280px] shrink-0 flex-col gap-4 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-4 text-sidebar-foreground"
      >
        <div className="px-2 text-label text-muted-foreground">Analytics</div>
        <nav aria-label="Analytics sections">
          <ul className="flex flex-col gap-0.5">
            {SECTIONS.map((section) => {
              const active = section.id === activeSection
              return (
                <li key={section.id}>
                  <button
                    type="button"
                    data-slot="analytics-section-item"
                    data-active={active ? "" : undefined}
                    aria-current={active ? "true" : undefined}
                    onClick={() => handleSectionClick(section.id)}
                    className={cn(
                      "flex h-8 w-full items-center gap-2 rounded-sm px-2 text-left text-body outline-none transition-colors focus-visible:shadow-focus-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon",
                      active
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    {section.icon}
                    <span className="min-w-0 flex-1 truncate">
                      {section.label}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      <main
        data-slot="analytics-main"
        className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-background"
      >
        <div
          data-slot="analytics-content"
          className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-5"
        >
          <header className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-heading text-foreground">Analytics</h1>
            <div
              data-slot="analytics-toolbar"
              className="flex flex-wrap items-center gap-2"
            >
              <Menu open={filterMenuOpen} onOpenChange={setFilterMenuOpen}>
                <MenuTrigger
                  render={
                    <Button
                      variant="secondary"
                      size="base"
                      aria-label={
                        pageFilter === "all"
                          ? "Filter pages"
                          : `Filter pages: ${activePageLabel}`
                      }
                    />
                  }
                >
                  <Filter aria-hidden="true" />
                  <span>Filter</span>
                  <ChevronDown aria-hidden="true" className="size-3.5" />
                </MenuTrigger>
                <MenuContent align="end">
                  <MenuRadioGroup
                    value={pageFilter}
                    onValueChange={(value) => {
                      if (typeof value !== "string") return
                      setPageFilter(value)
                      setFilterMenuOpen(false)
                      onPageFilterChange?.(value)
                    }}
                  >
                    {PAGE_FILTERS.map((item) => (
                      <MenuRadioItem key={item.value} value={item.value}>
                        {item.label}
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuContent>
              </Menu>

              <Menu open={dateMenuOpen} onOpenChange={setDateMenuOpen}>
                <MenuTrigger
                  render={
                    <Button
                      variant="secondary"
                      size="base"
                      aria-label={`Date range: ${dateRange}`}
                    />
                  }
                >
                  <Calendar aria-hidden="true" />
                  <span>{dateRange}</span>
                  <ChevronDown aria-hidden="true" className="size-3.5" />
                </MenuTrigger>
                <MenuContent align="end" className="w-56">
                  <MenuRadioGroup
                    value={dateRange}
                    onValueChange={(value) => {
                      if (typeof value !== "string") return
                      setDateRange(value)
                      setDateMenuOpen(false)
                      onDateRangeChange?.(value)
                    }}
                  >
                    {DATE_PRESETS.map((preset) => (
                      <MenuRadioItem key={preset} value={preset}>
                        {preset}
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuContent>
              </Menu>

              <Button
                variant="secondary"
                size="base"
                onClick={handleExport}
              >
                <Download aria-hidden="true" />
                Export to CSV
              </Button>
              <span role="status" aria-live="polite" className="sr-only">
                {exportStatus}
              </span>
            </div>
          </header>

          <section
            ref={(node) => {
              sectionRefs.current.traffic = node
            }}
            id={sectionId("traffic")}
            aria-labelledby={headingId("traffic")}
            className="flex scroll-mt-4 flex-col gap-4"
          >
            <AnalyticsSectionHeading
              headingId={headingId("traffic")}
              title="Traffic"
            />
            <AnalyticsStatGroup>
              <AnalyticsStatCard
                label="Human visitors"
                value="4"
                change="0%"
                trend="neutral"
              />
              <AnalyticsStatCard
                label="Views"
                value="4"
                change="100%"
                trend="up"
              />
              <AnalyticsStatCard label="Assistant" value="0" />
              <AnalyticsStatCard label="Searches" value="0" />
              <AnalyticsStatCard label="Feedback" value="0" />
            </AnalyticsStatGroup>
            <Chart data={TRAFFIC_DATA} series={TRAFFIC_SERIES}>
              <ChartHeader>
                <ChartTitle>Views over time</ChartTitle>
              </ChartHeader>
              <ChartLines />
            </Chart>
          </section>

          <section
            ref={(node) => {
              sectionRefs.current.rankings = node
            }}
            id={sectionId("rankings")}
            aria-labelledby={headingId("rankings")}
            className="flex scroll-mt-4 flex-col gap-3"
          >
            <AnalyticsSectionHeading
              headingId={headingId("rankings")}
              title="Rankings"
            >
              <Select
                items={[
                  { label: "Human views", value: "human" },
                  { label: "Agent views", value: "agent" },
                ]}
                value={rankingMetric}
                onValueChange={(value) => {
                  if (typeof value === "string") setRankingMetric(value)
                }}
              >
                <SelectTrigger
                  aria-label="Ranking metric"
                  className="w-40"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="human">Human views</SelectItem>
                  <SelectItem value="agent">Agent views</SelectItem>
                </SelectContent>
              </Select>
            </AnalyticsSectionHeading>
            {rankingMetric === "human" ? (
              <Table aria-label="Rankings">
                <TableCaption className="sr-only">Rankings</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Page</TableHead>
                    <TableHead className="text-right">Count</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <span className="tabular-nums text-muted-foreground">
                        1
                      </span>
                    </TableCell>
                    <TableCell>/</TableCell>
                    <TableCell className="text-right">
                      <span className="tabular-nums">4</span>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            ) : (
              <AnalyticsEmptyState title="No rankings for this metric" />
            )}
          </section>

          <section
            ref={(node) => {
              sectionRefs.current.assistant = node
            }}
            id={sectionId("assistant")}
            aria-labelledby={headingId("assistant")}
            className="flex scroll-mt-4 flex-col gap-4"
          >
            <AnalyticsSectionHeading
              headingId={headingId("assistant")}
              title="Assistant"
            />
            <AnalyticsStatGroup>
              <AnalyticsStatCard
                label="Total conversations"
                value="0"
                change="0%"
              />
              <AnalyticsStatCard
                label="Satisfaction"
                value="No data"
              />
            </AnalyticsStatGroup>
            <AnalyticsPanel title="Assistant routing">
              <p className="text-body text-muted-foreground">
                Add your support and sales emails so the assistant can route
                questions it cannot resolve.
              </p>
              <div>
                <Button
                  variant="secondary"
                  size="base"
                  onClick={onSetupRouting}
                >
                  Set up routing
                </Button>
              </div>
            </AnalyticsPanel>
            <Chart data={ASSISTANT_DATA} series={ASSISTANT_SERIES}>
              <ChartHeader>
                <ChartTitle>Assistant usage</ChartTitle>
              </ChartHeader>
              <ChartLines />
            </Chart>
          </section>

          <section
            ref={(node) => {
              sectionRefs.current.search = node
            }}
            id={sectionId("search")}
            aria-labelledby={headingId("search")}
            className="flex scroll-mt-4 flex-col gap-4"
          >
            <AnalyticsSectionHeading
              headingId={headingId("search")}
              title="Search"
            />
            <AnalyticsStatGroup>
              <AnalyticsStatCard label="Unique queries" value="0" />
              <AnalyticsStatCard label="Zero-result searches" value="0" />
              <AnalyticsStatCard label="Click-through rate" value="0%" />
            </AnalyticsStatGroup>
            <div className="grid gap-4 md:grid-cols-2">
              <AnalyticsPanel title="Top searches">
                <AnalyticsEmptyState title="No searches in this range" />
              </AnalyticsPanel>
              <AnalyticsPanel title="Zero-result search queries">
                <AnalyticsEmptyState title="No zero result searches for this range" />
              </AnalyticsPanel>
            </div>
          </section>

          <section
            ref={(node) => {
              sectionRefs.current.automations = node
            }}
            id={sectionId("automations")}
            aria-labelledby={headingId("automations")}
            className="flex scroll-mt-4 flex-col gap-4"
          >
            <AnalyticsSectionHeading
              headingId={headingId("automations")}
              title="Automations"
            />
            <AnalyticsStatGroup>
              <AnalyticsStatCard label="PRs generated" value="0" />
              <AnalyticsStatCard label="PRs merged" value="0" />
              <AnalyticsStatCard label="Avg credits per run" value="0" />
              <AnalyticsStatCard label="Total credits" value="0" />
            </AnalyticsStatGroup>
            <AnalyticsEmptyState title="No automations for this deployment" />
          </section>

          <section
            ref={(node) => {
              sectionRefs.current.feedback = node
            }}
            id={sectionId("feedback")}
            aria-labelledby={headingId("feedback")}
            className="flex scroll-mt-4 flex-col gap-4"
          >
            <AnalyticsSectionHeading
              headingId={headingId("feedback")}
              title="Feedback"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <AnalyticsPanel title="Page ratings">
                <AnalyticsEmptyState title="No page ratings for this range" />
              </AnalyticsPanel>
              <AnalyticsPanel title="Detailed feedback">
                <AnalyticsEmptyState title="No feedback for this range" />
              </AnalyticsPanel>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export { AnalyticsEmptyState, AnalyticsScreen, AnalyticsStatCard }
