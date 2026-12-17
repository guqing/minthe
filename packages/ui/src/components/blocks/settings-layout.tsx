"use client"

import * as React from "react"
import {
  Bell,
  ChartColumn,
  CloudUpload,
  Download,
  GitBranch,
  Globe,
  KeyRound,
  LifeBuoy,
  Receipt,
  Settings,
  Sparkles,
  SquarePen,
  User,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Rail } from "./rail"
import { cn } from "@/lib/cn"

export type SettingsNavItem = {
  id: string
  label: string
  icon?: React.ReactNode
  href?: string
  active?: boolean
  onSelect?: () => void
}

export type SettingsNavSection = {
  id: string
  label: string
  items: SettingsNavItem[]
}

export type SettingsLayoutProps = {
  sections?: SettingsNavSection[]
  activeId?: string
  onSelect?: (item: SettingsNavItem) => void
  title?: React.ReactNode
  rail?: React.ReactNode
  sidebarFooter?: React.ReactNode
  ariaLabel?: string
  className?: string
  children?: React.ReactNode
}

const defaultSettingsSections: SettingsNavSection[] = [
  {
    id: "project",
    label: "Project",
    items: [
      { id: "domain", label: "Domain setup", icon: <Globe /> },
      { id: "site", label: "Site", icon: <Globe /> },
      { id: "access", label: "Access", icon: <KeyRound /> },
      { id: "editor", label: "Editor", icon: <SquarePen /> },
      { id: "git", label: "Git", icon: <GitBranch /> },
      { id: "publishing", label: "Publishing", icon: <CloudUpload /> },
    ],
  },
  {
    id: "organization",
    label: "Organization",
    items: [
      { id: "general", label: "General", icon: <Settings /> },
      { id: "members", label: "Members", icon: <Users /> },
      { id: "billing", label: "Billing", icon: <Receipt /> },
      { id: "usage", label: "Usage", icon: <ChartColumn /> },
      { id: "support", label: "Support", icon: <LifeBuoy /> },
      { id: "skills", label: "Skills", icon: <Sparkles /> },
      { id: "api-keys", label: "API keys", icon: <KeyRound /> },
      { id: "exports", label: "Exports", icon: <Download /> },
    ],
  },
  {
    id: "personal",
    label: "Personal",
    items: [
      { id: "profile", label: "Profile", icon: <User /> },
      { id: "notifications", label: "Notifications", icon: <Bell /> },
    ],
  },
]

function SettingsLayout({
  sections = defaultSettingsSections,
  activeId,
  onSelect,
  title = "Settings",
  rail,
  sidebarFooter,
  ariaLabel = "Settings",
  className,
  children,
}: SettingsLayoutProps) {
  const firstItemId = sections[0]?.items[0]?.id
  const [internalActive, setInternalActive] = React.useState(
    activeId ?? firstItemId
  )
  const selected = activeId ?? internalActive

  const select = (item: SettingsNavItem) => {
    if (activeId === undefined) setInternalActive(item.id)
    item.onSelect?.()
    onSelect?.(item)
  }

  return (
    <div
      data-slot="settings-layout"
      data-component="settings-layout"
      className={cn(
        "flex h-dvh min-h-0 w-full bg-background text-foreground",
        className
      )}
    >
      {rail === undefined ? <Rail activeId="settings" /> : rail}
      <aside
        data-slot="settings-sidebar"
        className="flex h-full min-h-0 w-70 shrink-0 flex-col border-r border-sidebar-border bg-sidebar"
      >
        {title ? (
          <h2
            data-slot="settings-sidebar-header"
            className="flex h-12 shrink-0 items-center px-4 text-label text-foreground"
          >
            {title}
          </h2>
        ) : null}
        <nav
          aria-label={ariaLabel}
          className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2 py-2"
        >
          {sections.map((section) => (
            <div
              key={section.id}
              data-slot="settings-section"
              className="flex flex-col gap-0.5"
            >
              <h2 className="px-2 pb-1 text-meta text-muted-foreground">
                {section.label}
              </h2>
              {section.items.map((item) => {
                const active = item.active ?? item.id === selected
                const className = cn(
                  "h-8 w-full justify-start gap-2 rounded-md px-2 text-body",
                  active &&
                    "bg-sidebar-accent text-foreground hover:bg-sidebar-accent hover:text-foreground"
                )
                return (
                  <Button
                    key={item.id}
                    type="button"
                    variant="ghost"
                    size="base"
                    data-slot="settings-nav-item"
                    aria-current={active ? "page" : undefined}
                    className={className}
                    onClick={() => select(item)}
                    render={item.href ? <a href={item.href} /> : undefined}
                    nativeButton={item.href ? false : undefined}
                  >
                    {item.icon ? (
                      <span
                        className="shrink-0 text-icon [&_svg]:size-4"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                    ) : null}
                    <span className="min-w-0 flex-1 truncate text-left">
                      {item.label}
                    </span>
                  </Button>
                )
              })}
            </div>
          ))}
        </nav>
        {sidebarFooter ? (
          <div
            data-slot="settings-sidebar-footer"
            className="shrink-0 border-t border-sidebar-border p-2"
          >
            {sidebarFooter}
          </div>
        ) : null}
      </aside>
      <main
        data-slot="settings-content"
        className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-background"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}

export { SettingsLayout, defaultSettingsSections }
