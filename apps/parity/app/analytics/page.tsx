import {
  ArrowUp,
  Calendar,
  ChevronsUpDown,
  Download,
  Filter,
  Minus,
} from "lucide-react"
import { Badge } from "@minthe-ui/ui/badge"
import { Button } from "@minthe-ui/ui/button"
import { Card } from "@minthe-ui/ui/card"
import {
  Chart,
  ChartHeader,
  ChartLines,
  ChartTitle,
} from "@minthe-ui/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@minthe-ui/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@minthe-ui/ui/table"
import { AnalyticsSidebar } from "@/components/nav-sidebars"
import { ParityShell } from "@/components/parity-shell"
import { TopBar } from "@/components/top-bar"

const labels = [
  "20 Oct",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "30",
  "31",
  "1 Nov",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
]

const humans = labels.map((_, index) => (index === 23 ? 4 : 0))
const agents = labels.map(() => 0)

const chartDates = [
  "2026-10-20",
  "2026-10-21",
  "2026-10-22",
  "2026-10-23",
  "2026-10-24",
  "2026-10-25",
  "2026-10-26",
  "2026-10-27",
  "2026-10-28",
  "2026-10-29",
  "2026-10-30",
  "2026-10-31",
  "2026-11-01",
  "2026-11-02",
  "2026-11-03",
  "2026-11-04",
  "2026-11-05",
  "2026-11-06",
  "2026-11-07",
  "2026-11-08",
  "2026-11-09",
  "2026-11-10",
  "2026-11-11",
  "2026-11-12",
  "2026-11-13",
  "2026-11-14",
  "2026-11-15",
  "2026-11-16",
  "2026-11-17",
  "2026-11-18",
]

const chartData = chartDates.map((date, index) => ({
  date,
  values: { humans: humans[index] ?? 0, agents: agents[index] ?? 0 },
}))

const metrics = [
  { label: "Human visitors", value: "4", delta: "0%", tone: "flat" as const },
  { label: "Views", value: "4", delta: "100%", tone: "up" as const },
  { label: "Assistant", value: "0" },
  { label: "Searches", value: "0" },
  { label: "Feedback", value: "0" },
]

export default function AnalyticsPage() {
  return (
    <ParityShell sidebar={<AnalyticsSidebar />}>
      <TopBar breadcrumbs={[{ label: "Analytics" }, { label: "Traffic" }]} />
      <main className="min-h-0 flex-1 overflow-y-auto bg-background">
        <div className="mx-auto flex w-full max-w-[1104px] flex-col px-10 pt-6 pb-8">
          <section id="traffic" className="flex flex-col gap-[18px]">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <h1 className="text-heading-sm text-foreground">Traffic</h1>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="small">
                  <Filter aria-hidden="true" />
                  Filter
                  <ChevronsUpDown className="text-icon" aria-hidden="true" />
                </Button>
                <Button variant="secondary" size="small">
                  <Calendar aria-hidden="true" />
                  Last 30 days
                  <ChevronsUpDown className="text-icon" aria-hidden="true" />
                </Button>
                <Button variant="secondary" size="small">
                  <Download aria-hidden="true" />
                  Export to CSV
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-border bg-card shadow-weak md:grid-cols-5">
              {metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className={
                    index > 0
                      ? "border-t border-border p-4 md:border-t-0 md:border-l"
                      : "p-4"
                  }
                >
                  <div className="flex items-baseline gap-2">
                    <span className="text-heading-sm text-foreground">
                      {metric.value}
                    </span>
                    {metric.delta ? (
                      metric.tone === "up" ? (
                        <Badge variant="success" size="small">
                          <ArrowUp aria-hidden="true" />
                          {metric.delta}
                        </Badge>
                      ) : (
                        <Badge variant="ghost" size="small">
                          <Minus aria-hidden="true" />
                          {metric.delta}
                        </Badge>
                      )
                    ) : null}
                  </div>
                  <p className="mt-1 text-body-lg text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <Chart
              className="justify-self-stretch"
              data={chartData}
              series={[
                { key: "humans", label: "Humans" },
                { key: "agents", label: "Agents" },
              ]}
            >
              <ChartHeader>
                <ChartTitle>Views over time</ChartTitle>
              </ChartHeader>
              <ChartLines />
              <ul className="mt-2 flex rounded-b-lg border-t border-border bg-muted">
                <li className="flex h-10 w-1/2 items-center justify-between px-4">
                  <span className="flex items-center gap-1.5 text-meta-sm text-muted-foreground">
                    <span
                      aria-hidden="true"
                      className="size-3 rounded-sm bg-chart-1"
                    />
                    Humans
                  </span>
                  <span className="flex items-center gap-1 text-meta-sm">
                    <span className="text-foreground">4</span>
                    <span className="text-muted-foreground">100%</span>
                  </span>
                </li>
                <li className="flex h-10 w-1/2 items-center justify-between px-4">
                  <span className="flex items-center gap-1.5 text-meta-sm text-muted-foreground">
                    <span
                      aria-hidden="true"
                      className="size-3 rounded-sm bg-chart-2"
                    />
                    Agents
                  </span>
                  <span className="flex items-center gap-1 text-meta-sm">
                    <span className="text-foreground">0</span>
                    <span className="text-muted-foreground">0%</span>
                  </span>
                </li>
              </ul>
            </Chart>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 px-1">
                <h2 className="text-body-lg-strong text-foreground">
                  Rankings
                </h2>
                <Select
                  items={{
                    human: "Human views",
                    agent: "Agent views",
                    source: "Sources",
                  }}
                  defaultValue="human"
                >
                  <SelectTrigger
                    aria-label="Ranking metric"
                    className="w-[160px]"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent align="end">
                    <SelectItem value="human">Human views</SelectItem>
                    <SelectItem value="agent">Agent views</SelectItem>
                    <SelectItem value="source">Sources</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-9 pl-3 text-right">#</TableHead>
                    <TableHead className="pl-4">Page</TableHead>
                    <TableHead className="w-24 px-4 text-right">
                      Count
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="w-9 pl-3 text-right text-muted-foreground">
                      1
                    </TableCell>
                    <TableCell className="pl-4 text-body-lg">/</TableCell>
                    <TableCell className="w-24 px-4 text-right text-body-lg">
                      4
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </section>

          <div className="my-10 py-1">
            <div className="h-px bg-border" />
          </div>

          <section id="assistant" className="flex flex-col gap-[18px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-heading-sm text-foreground">Assistant</h2>
              <Button variant="secondary" size="small">
                <Calendar aria-hidden="true" />
                Last 30 days
                <ChevronsUpDown className="text-icon" aria-hidden="true" />
              </Button>
            </div>
            <Card className="items-start gap-1 p-4">
              <p className="text-body-lg-strong text-foreground">
                0 assistant conversations
              </p>
              <p className="text-body text-muted-foreground">
                Reader questions answered by the assistant will appear here.
              </p>
            </Card>
          </section>

          <div className="my-10 py-1">
            <div className="h-px bg-border" />
          </div>

          <section id="search" className="flex flex-col gap-[18px]">
            <h2 className="text-heading-sm text-foreground">Search</h2>
            <Card className="items-start gap-1 p-4">
              <p className="text-body-lg-strong text-foreground">
                0 searches
              </p>
              <p className="text-body text-muted-foreground">
                Queries readers run on your docs site will appear here.
              </p>
            </Card>
          </section>

          <div className="my-10 py-1">
            <div className="h-px bg-border" />
          </div>

          <section id="automations" className="flex flex-col gap-[18px]">
            <h2 className="text-heading-sm text-foreground">Automations</h2>
            <Card className="items-start gap-1 p-4">
              <p className="text-body-lg-strong text-foreground">
                No automation runs yet
              </p>
              <p className="text-body text-muted-foreground">
                Runs from Autopilot and scheduled tasks will appear here.
              </p>
            </Card>
          </section>

          <div className="my-10 py-1">
            <div className="h-px bg-border" />
          </div>

          <section id="feedback" className="flex flex-col gap-[18px] pb-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <h2 className="text-heading-sm text-foreground">Feedback</h2>
              <div className="flex gap-2">
                <Button variant="secondary" size="small">
                  <Filter aria-hidden="true" />
                  Filter
                  <ChevronsUpDown className="text-icon" aria-hidden="true" />
                </Button>
                <Button variant="secondary" size="small">
                  <Calendar aria-hidden="true" />
                  Last 30 days
                  <ChevronsUpDown className="text-icon" aria-hidden="true" />
                </Button>
              </div>
            </div>
            <Card className="items-start gap-1 p-4">
              <p className="text-body-lg-strong text-foreground">
                No feedback in this range
              </p>
              <p className="text-body text-muted-foreground">
                Page ratings and detailed feedback submitted by readers will
                appear here.
              </p>
            </Card>
          </section>
        </div>
      </main>
    </ParityShell>
  )
}
