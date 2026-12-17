"use client"

import * as React from "react"
import {
  Bell,
  Calendar,
  Check,
  ChevronDown,
  BookOpen,
  Inbox,
  Mail,
  MessageSquare,
  MoreHorizontal,
  PenLine,
} from "lucide-react"
import { cn } from "@/lib/cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/ui/menu"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

export type InboxSection =
  | "all"
  | "suggestion"
  | "comment"
  | "request"
  | "verification"

export interface InboxItem {
  id: string
  section: Exclude<InboxSection, "all">
  category?: string
  kind?: string
  title: string
  description?: string
  page?: string
  time?: string
  unread?: boolean
}

type FilterOption = { value: string; label: string }

const SECTION_CONFIG: Record<
  InboxSection,
  {
    label: string
    emptyTitle: string
    emptyDescription: string
    filters: FilterOption[]
    defaultFilter: string
    icon: React.ReactNode
  }
> = {
  all: {
    label: "All",
    emptyTitle: "Nothing needs your attention",
    emptyDescription:
      "Comments, suggestions, requests and invitations that need you here.",
    filters: [
      { value: "unread", label: "Unread" },
      { value: "read", label: "Read" },
    ],
    defaultFilter: "unread",
    icon: <Inbox aria-hidden="true" />,
  },
  suggestion: {
    label: "Suggestions",
    emptyTitle: "No suggestions right now",
    emptyDescription:
      "Suggestions from the agent and your teammates will appear here.",
    filters: [
      { value: "all", label: "All" },
      { value: "agent", label: "From the agent" },
      { value: "people", label: "From people" },
    ],
    defaultFilter: "all",
    icon: <PenLine aria-hidden="true" />,
  },
  comment: {
    label: "Comments",
    emptyTitle: "No comments right now",
    emptyDescription: "Comments on your pages will appear here.",
    filters: [
      { value: "all", label: "All" },
      { value: "mentions", label: "Mentions" },
      { value: "my-pages", label: "On my pages" },
    ],
    defaultFilter: "all",
    icon: <MessageSquare aria-hidden="true" />,
  },
  request: {
    label: "Requests & invites",
    emptyTitle: "No requests or invites right now",
    emptyDescription: "Requests and invitations will appear here.",
    filters: [
      { value: "all", label: "All" },
      { value: "requests", label: "Requests" },
      { value: "invites", label: "Invites" },
    ],
    defaultFilter: "all",
    icon: <Mail aria-hidden="true" />,
  },
  verification: {
    label: "Verification",
    emptyTitle: "No verification updates right now",
    emptyDescription:
      "Pages that need verification or have gone outdated will appear here.",
    filters: [
      { value: "for-me", label: "For me" },
      { value: "outdated", label: "Outdated" },
      { value: "needs-verification", label: "Needs verification" },
      { value: "verified", label: "Verified" },
    ],
    defaultFilter: "for-me",
    icon: <Check aria-hidden="true" />,
  },
}

const SECTION_ORDER: InboxSection[] = [
  "all",
  "suggestion",
  "comment",
  "request",
  "verification",
]

const EMPTY_ITEMS: InboxItem[] = []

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

export interface InboxSidebarProps {
  activeSection: InboxSection
  onSectionChange: (section: InboxSection) => void
  className?: string
}

function InboxSidebar({
  activeSection,
  onSectionChange,
  className,
}: InboxSidebarProps) {
  return (
    <aside
      data-slot="inbox-sidebar"
      aria-label="Inbox"
      className={cn(
        "flex w-[280px] shrink-0 flex-col gap-4 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-4 text-sidebar-foreground",
        className
      )}
    >
      <div className="px-2 text-label text-muted-foreground">Inbox</div>
      <nav data-slot="inbox-section-nav" aria-label="Inbox sections">
        <ul className="flex flex-col gap-0.5">
          {SECTION_ORDER.map((section) => {
            const config = SECTION_CONFIG[section]
            const active = section === activeSection
            return (
              <li key={section}>
                <button
                  type="button"
                  data-slot="inbox-section-item"
                  data-active={active ? "" : undefined}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSectionChange(section)}
                  className={cn(
                    "flex h-8 w-full items-center gap-2 rounded-sm px-2 text-left text-body outline-none transition-colors focus-visible:shadow-focus-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon",
                    active
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  {config.icon}
                  <span className="min-w-0 flex-1 truncate">
                    {config.label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export interface InboxEmptyStateProps {
  title?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

function InboxEmptyState({
  title = "Nothing needs your attention",
  description = "Comments, suggestions, requests and invitations that need you here.",
  icon,
  className,
}: InboxEmptyStateProps) {
  return (
    <div
      data-slot="inbox-empty-state"
      role="status"
      className={cn(
        "mx-auto flex max-w-md flex-col items-center gap-2 px-6 py-16 text-center",
        className
      )}
    >
      <div
        data-slot="inbox-empty-icon"
        aria-hidden="true"
        className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-icon shadow-weak [&_svg]:size-4"
      >
        {icon ?? <Inbox aria-hidden="true" />}
      </div>
      <h2 className="text-label text-foreground">{title}</h2>
      {description ? (
        <p className="text-body text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}

export interface InboxListProps {
  items: InboxItem[]
  onItemSelect?: (item: InboxItem) => void
  className?: string
}

function InboxList({ items, onItemSelect, className }: InboxListProps) {
  const sectionLabels: Record<Exclude<InboxSection, "all">, string> = {
    suggestion: "Suggestion",
    comment: "Comment",
    request: "Request",
    verification: "Verification",
  }
  const kindLabels: Record<Exclude<InboxSection, "all">, string> = {
    suggestion: "Suggestion",
    comment: "Comment",
    request: "Request",
    verification: "Verification",
  }

  return (
    <ul
      data-slot="inbox-list"
      aria-label="Inbox items"
      className={cn("flex flex-col gap-2", className)}
    >
      {items.map((item) => (
        <li key={item.id} data-slot="inbox-list-row" data-unread={item.unread !== false ? "" : undefined}>
          <button
            type="button"
            data-slot="inbox-item"
            onClick={() => onItemSelect?.(item)}
            className="flex w-full items-start gap-3 rounded-lg border border-border bg-card p-3 text-left shadow-weak outline-none transition-colors hover:bg-card-hover focus-visible:shadow-focus-ring"
          >
            <span
              aria-hidden="true"
              className={cn(
                "mt-1.5 size-2 shrink-0 rounded-full",
                item.unread !== false ? "bg-brand" : "bg-transparent"
              )}
            />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-label text-foreground">
                  {item.title}
                </span>
                <Badge variant="secondary" size="small">
                  {item.kind ?? sectionLabels[item.section] ?? kindLabels[item.section]}
                </Badge>
              </span>
              {item.description ? (
                <span className="text-meta-sm text-muted-foreground">
                  {item.description}
                </span>
              ) : null}
              {item.page || item.time ? (
                <span className="flex items-center gap-2 text-meta-sm text-muted-foreground">
                  {item.page ? <span>{item.page}</span> : null}
                  {item.time ? <span>{item.time}</span> : null}
                </span>
              ) : null}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export interface InboxScreenProps {
  defaultSection?: InboxSection
  section?: InboxSection
  onSectionChange?: (section: InboxSection) => void
  items?: InboxItem[]
  onDateRangeChange?: (range: string) => void
  onMarkAllRead?: () => void
  onItemSelect?: (item: InboxItem) => void
  className?: string
}

function InboxScreen({
  defaultSection = "all",
  section,
  onSectionChange,
  items = EMPTY_ITEMS,
  onDateRangeChange,
  onMarkAllRead,
  onItemSelect,
  className,
}: InboxScreenProps) {
  const [internalSection, setInternalSection] =
    React.useState<InboxSection>(defaultSection)
  const activeSection = section ?? internalSection
  const [filter, setFilter] = React.useState<string>(
    SECTION_CONFIG[activeSection].defaultFilter
  )
  const [dateRange, setDateRange] = React.useState("Last 30 days")
  const [dateMenuOpen, setDateMenuOpen] = React.useState(false)
  const [itemList, setItemList] = React.useState<InboxItem[]>(items)

  React.useEffect(() => {
    setItemList(items)
  }, [items])

  React.useEffect(() => {
    setFilter(SECTION_CONFIG[activeSection].defaultFilter)
  }, [activeSection])

  const config = SECTION_CONFIG[activeSection]
  const sectionLabel = config.label

  const handleSectionChange = (next: InboxSection) => {
    if (section === undefined) setInternalSection(next)
    onSectionChange?.(next)
  }

  const filteredItems = itemList.filter((item) => {
    if (activeSection !== "all" && item.section !== activeSection) return false
    if (activeSection === "all") {
      return filter === "read" ? item.unread === false : item.unread !== false
    }
    if (filter === "all") return true
    return item.category === filter
  })

  const handleMarkAllRead = () => {
    setItemList((current) =>
      current.map((item) => ({ ...item, unread: false }))
    )
    onMarkAllRead?.()
  }

  const filters = config.filters

  return (
    <div
      data-slot="inbox-screen"
      data-component="inbox-screen"
      className={cn(
        "flex h-full min-h-[560px] w-full overflow-hidden bg-background text-foreground",
        className
      )}
    >
      <div
        data-slot="inbox-rail"
        aria-hidden="true"
        className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-border bg-rail py-3 sm:flex"
      >
        <span className="flex size-8 items-center justify-center rounded-md text-icon [&_svg]:size-4">
          <BookOpen aria-hidden="true" />
        </span>
        <span className="flex size-8 items-center justify-center rounded-md text-icon [&_svg]:size-4">
          <Bell aria-hidden="true" />
        </span>
      </div>
      <InboxSidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      <main
        data-slot="inbox-main"
        className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-background"
      >
        <div
          data-slot="inbox-content"
          className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-5"
        >
          <header className="flex flex-col gap-1">
            <h1 className="sr-only">Inbox</h1>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-meta-sm text-muted-foreground">
                <li>Inbox</li>
                <li aria-hidden="true">
                  <ChevronDown
                    className="size-3.5 -rotate-90"
                    aria-hidden="true"
                  />
                </li>
                <li aria-current="page" className="text-foreground">
                  {sectionLabel}
                </li>
              </ol>
            </nav>
          </header>

          <div
            data-slot="inbox-toolbar"
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <SegmentedControl
              aria-label="Inbox filter"
              value={[filter]}
              onValueChange={(value) => {
                const next = Array.isArray(value) ? value[0] : value
                if (typeof next === "string" && next) setFilter(next)
              }}
            >
              {filters.map((option) => (
                <SegmentedControlItem key={option.value} value={option.value}>
                  {option.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>

            <div className="flex items-center gap-1.5">
              <Menu open={dateMenuOpen} onOpenChange={setDateMenuOpen}>
                <MenuTrigger
                  render={
                    <Button variant="secondary" size="base" aria-label={`Date range: ${dateRange}`} />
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

              <Menu>
                <MenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="small"
                      shape="square"
                      aria-label="More actions"
                    />
                  }
                >
                  <MoreHorizontal aria-hidden="true" />
                </MenuTrigger>
                <MenuContent align="end">
                  <MenuItem onClick={handleMarkAllRead}>
                    Mark all as read
                  </MenuItem>
                </MenuContent>
              </Menu>
            </div>
          </div>

          {filteredItems.length > 0 ? (
            <InboxList items={filteredItems} onItemSelect={onItemSelect} />
          ) : (
            <InboxEmptyState
              title={config.emptyTitle}
              description={config.emptyDescription}
              icon={config.icon}
            />
          )}
        </div>
      </main>
    </div>
  )
}

export { InboxEmptyState, InboxList, InboxScreen, InboxSidebar }
