import Link from "next/link"
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Globe,
  RefreshCw,
  MessageSquare,
  Sparkles,
  X,
} from "lucide-react"
import { Badge } from "@minthe-ui/ui/badge"
import { Button } from "@minthe-ui/ui/button"
import { Card } from "@minthe-ui/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@minthe-ui/ui/table"
import { ParityShell } from "@/components/parity-shell"
import { PublishesSidebar } from "@/components/nav-sidebars"
import { TopBar } from "@/components/top-bar"

export default function PublishesPage() {
  return (
    <ParityShell sidebar={<PublishesSidebar />}>
      <TopBar breadcrumbs={[{ label: "Publishes" }, { label: "Overview" }]} />
      <main className="min-h-0 flex-1 overflow-y-auto bg-background">
        <div className="mx-auto flex w-full max-w-[1104px] flex-col gap-8 px-10 pt-6 pb-8">
          <Card className="flex-col gap-3 p-1 shadow-weak md:flex-row md:gap-2">
            <div
              aria-hidden="true"
              className="relative hidden h-[248px] w-[440px] shrink-0 overflow-hidden rounded-sm border border-border bg-background md:block"
            >
              <div className="flex h-7 items-center gap-1.5 border-b border-border bg-card px-2.5">
                <span className="size-2 rounded-full bg-brand" />
                <span className="text-meta-sm text-muted-foreground">
                  minthe starter kit
                </span>
                <span className="ml-auto flex gap-1">
                  <span className="h-1.5 w-8 rounded-full bg-muted" />
                  <span className="h-1.5 w-6 rounded-full bg-muted" />
                </span>
              </div>
              <div className="flex gap-6 p-4">
                <div className="flex w-24 flex-col gap-2">
                  <span className="h-1.5 w-12 rounded-full bg-muted" />
                  <span className="h-1.5 w-16 rounded-full bg-muted" />
                  <span className="h-1.5 w-14 rounded-full bg-muted" />
                  <span className="h-1.5 w-10 rounded-full bg-muted" />
                  <span className="h-1.5 w-16 rounded-full bg-muted" />
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <span className="h-3 w-28 rounded-sm bg-muted" />
                  <span className="h-1.5 w-36 rounded-full bg-muted" />
                  <span className="mt-2 h-1.5 w-full rounded-full bg-muted" />
                  <span className="h-1.5 w-5/6 rounded-full bg-muted" />
                  <div className="mt-2 flex gap-2">
                    <span className="h-10 w-1/2 rounded-sm bg-success-surface" />
                    <span className="h-10 w-1/2 rounded-sm bg-success-surface" />
                  </div>
                  <span className="mt-1 h-1.5 w-24 rounded-full bg-muted" />
                  <span className="h-1.5 w-32 rounded-full bg-muted" />
                </div>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-4 p-3">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <h1 className="text-body-lg-strong text-foreground">
                      Minthe Starter Kit
                    </h1>
                    <Badge variant="success" size="small">
                      <Check aria-hidden="true" />
                      Live
                    </Badge>
                  </div>
                  <Button
                    variant="secondary"
                    size="base"
                    render={<Link href="/editor" />}
                    nativeButton={false}
                  >
                    Visit site
                    <ArrowUpRight aria-hidden="true" />
                  </Button>
                </div>
                <p className="flex items-center gap-1.5 text-meta text-muted-foreground">
                  <Sparkles className="size-3.5 text-icon" aria-hidden="true" />
                  Created 6 days ago
                </p>
              </div>

              <ul className="flex flex-col gap-2 text-body md:mt-auto">
                <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <Globe className="size-4 text-icon" aria-hidden="true" />
                  <Link
                    href="/editor"
                    className="inline-flex items-center gap-1 text-foreground underline-offset-4 outline-none hover:underline focus-visible:shadow-focus-ring"
                  >
                    guqing-dev-56c4b395.example.com
                    <ArrowUpRight
                      className="size-3.5 text-icon"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/settings/domain"
                    className="text-foreground underline-offset-4 outline-none hover:underline focus-visible:shadow-focus-ring"
                  >
                    Add custom domain
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <GitBranch className="size-4 text-icon" aria-hidden="true" />
                  <Link
                    href="/settings/git"
                    className="text-foreground underline-offset-4 outline-none hover:underline focus-visible:shadow-focus-ring"
                  >
                    Set up Git repository
                  </Link>
                </li>
              </ul>
            </div>
          </Card>

          <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-2.5 shadow-weak">
            <MessageSquare className="size-4 shrink-0 text-brand" aria-hidden="true" />
            <p className="min-w-0 flex-1 text-body text-foreground">
              Get notified about site updates and make changes directly from
              Slack
            </p>
            <Button variant="secondary" size="small" className="shrink-0">
              Connect Slack
            </Button>
            <Button
              variant="ghost"
              size="small"
              shape="square"
              aria-label="Dismiss Slack banner"
              className="shrink-0"
            >
              <X aria-hidden="true" />
            </Button>
          </div>

          <section className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-4 px-4">
              <h2 className="text-body-lg text-foreground">Publishes</h2>
              <Button variant="secondary" size="small">
                <RefreshCw aria-hidden="true" />
                Manual update
              </Button>
            </div>
            <div className="overflow-hidden rounded-xl border border-border bg-muted shadow-weak">
              <div className="[&_[data-slot=table-container]]:rounded-none [&_[data-slot=table-container]]:border-0 [&_[data-slot=table-container]]:bg-card [&_[data-slot=table-container]]:shadow-none">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="w-[200px] pl-3">Update</TableHead>
                      <TableHead className="pl-4">Changes</TableHead>
                      <TableHead className="w-[200px] pl-4">Status</TableHead>
                      <TableHead className="w-[140px] pl-4">Time</TableHead>
                      <TableHead className="w-12 px-4">
                        <span className="sr-only">Open</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="pl-3 text-body-lg text-foreground">
                        Creating your site
                      </TableCell>
                      <TableCell className="pl-4 text-muted-foreground">
                        —
                      </TableCell>
                      <TableCell className="pl-4">
                        <Badge variant="success" size="small">
                          <Check aria-hidden="true" />
                          Successful
                        </Badge>
                      </TableCell>
                      <TableCell className="pl-4 text-muted-foreground">
                        6 days ago
                      </TableCell>
                      <TableCell className="px-4 text-right">
                        <ChevronRight
                          className="ml-auto size-4 text-icon"
                          aria-hidden="true"
                        />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className="flex h-10 items-center justify-between border-t border-border px-3 text-meta-sm text-muted-foreground">
                <p>Showing 1 out of 1 items</p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="small"
                    shape="square"
                    aria-label="Previous page"
                    disabled
                  >
                    <ChevronLeft aria-hidden="true" />
                  </Button>
                  <span className="text-body tabular-nums">1 / 1</span>
                  <Button
                    variant="ghost"
                    size="small"
                    shape="square"
                    aria-label="Next page"
                    disabled
                  >
                    <ChevronRight aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </ParityShell>
  )
}
