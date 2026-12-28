import type { ReactNode } from "react"
import { ChevronRight, PanelLeft } from "lucide-react"
import { Button } from "@minthe-ui/ui/button"
import { Kbd } from "@minthe-ui/ui/kbd"

export type Crumb = { label: string }

export function TopBar({
  breadcrumbs,
  actions,
  showSearch = false,
  showAgent = true,
}: {
  breadcrumbs?: Crumb[]
  actions?: ReactNode
  showSearch?: boolean
  showAgent?: boolean
}) {
  return (
    <header className="flex h-12 shrink-0 items-center gap-2 bg-background px-2 py-2">
      <Button
        variant="ghost"
        size="base"
        shape="square"
        aria-label="Collapse sidebar"
        title="Collapse sidebar"
        className="size-8"
      >
        <PanelLeft aria-hidden="true" />
      </Button>
      {showAgent ? (
        <Button
          variant="secondary"
          size="base"
          aria-label="Open Agent"
          aria-keyshortcuts="Meta+J Control+J"
        >
          <SparkleMark />
          Ask agent
          <Kbd className="ml-1">⌘J</Kbd>
        </Button>
      ) : null}
      {showSearch ? (
        <Button
          variant="secondary"
          size="base"
          aria-label="Search"
          aria-keyshortcuts="Meta+K Control+K"
        >
          <SearchMark />
          Search
          <Kbd className="ml-1">⌘K</Kbd>
        </Button>
      ) : null}
      {breadcrumbs?.length ? (
        <nav aria-label="Breadcrumb" className="px-2">
          <ol className="flex items-center gap-1.5 text-body">
            {breadcrumbs.map((crumb, index) => {
              const last = index === breadcrumbs.length - 1
              return (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight
                      className="size-3.5 text-icon"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span
                    aria-current={last ? "page" : undefined}
                    className={
                      last ? "text-foreground" : "text-muted-foreground"
                    }
                  >
                    {crumb.label}
                  </span>
                </li>
              )
            })}
          </ol>
        </nav>
      ) : null}
      {actions ? (
        <div className="ml-auto flex items-center gap-2">{actions}</div>
      ) : null}
    </header>
  )
}

function SparkleMark() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <path
        d="M8 1.5 9.5 6 14 7.5 9.5 9 8 13.5 6.5 9 2 7.5 6.5 6 8 1.5Z"
        fill="currentColor"
        opacity="0.75"
      />
    </svg>
  )
}

function SearchMark() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="7" cy="7" r="4.25" />
      <path d="m10.25 10.25 3 3" strokeLinecap="round" />
    </svg>
  )
}
