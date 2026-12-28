import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronRight, PanelTop } from "lucide-react"
import { cn } from "@minthe-ui/ui/cn"

export function Sidebar({
  title,
  badge,
  children,
  footer,
}: {
  title: string
  badge?: ReactNode
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <aside
      aria-label="Section navigation"
      data-testid="sidebar"
      className="flex w-[280px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground"
    >
      <div className="flex h-12 shrink-0 items-center gap-2 px-4">
        <span className="text-body text-muted-foreground">{title}</span>
        {badge}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">{children}</div>
      {footer ? <div className="shrink-0 px-2 pb-2">{footer}</div> : null}
    </aside>
  )
}

export function SidebarSection({
  label,
  children,
  className,
}: {
  label?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      {label ? (
        <div className="px-2 pt-4 pb-1 text-meta text-muted-foreground">
          {label}
        </div>
      ) : null}
      {children}
    </div>
  )
}

export function SidebarLink({
  href,
  label,
  icon,
  active = false,
}: {
  href: string
  label: string
  icon?: ReactNode
  active?: boolean
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-8 items-center gap-2 rounded-sm px-2 text-body outline-none transition-colors focus-visible:shadow-focus-ring",
        active
          ? "bg-sidebar-accent text-foreground"
          : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      )}
    >
      {icon ? (
        <span
          className="shrink-0 text-icon [&_svg]:size-4"
          aria-hidden="true"
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </Link>
  )
}

export function SiteConfigCard() {
  return (
    <Link
      href="/editor"
      className="flex flex-col gap-1 rounded-lg border border-border bg-card p-3 text-card-foreground shadow-weak outline-none transition-colors hover:bg-card-hover focus-visible:shadow-focus-ring"
    >
      <span className="flex items-center gap-2 text-label">
        <PanelTop className="size-4 text-icon" aria-hidden="true" />
        Site configuration
        <ChevronRight className="ml-auto size-4 text-icon" aria-hidden="true" />
      </span>
      <span className="text-meta-sm text-muted-foreground">
        Navigation, theme, colors and logo. Changes go live when you publish.
      </span>
    </Link>
  )
}
