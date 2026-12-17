"use client"

import * as React from "react"
import { Rail } from "@minthe/ui/blocks/rail"

export function RailDemo() {
  const [active, setActive] = React.useState("write")
  const [theme, setTheme] = React.useState<"light" | "dark">("light")
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex h-[480px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <Rail
        activeId={active}
        theme={theme}
        onThemeChange={(next) => {
          setTheme(next)
          setLastAction(`theme: ${next}`)
        }}
        onSelect={(item) => {
          setActive(item.id)
          setLastAction(`nav: ${item.label}`)
        }}
        onSearch={() => setLastAction("search")}
        onShortcuts={() => setLastAction("shortcuts")}
        onProjectSelect={(projectId) =>
          setLastAction(`project: ${projectId}`)
        }
        projects={[
          { id: "docs", name: "Docs" },
          { id: "blog", name: "Blog" },
        ]}
        onSignOut={() => setLastAction("sign out")}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <p className="text-meta text-muted-foreground">Workspace canvas</p>
        <h3 className="text-subheading">Active section: {active}</h3>
        <p className="text-body text-muted-foreground">
          Hover an icon to see its tooltip. Open the project, help, or profile
          menus from the rail.
        </p>
        <p
          data-testid="rail-last-action"
          className="mt-auto text-meta-sm text-muted-foreground"
        >
          Last action: {lastAction}
        </p>
      </div>
    </div>
  )
}

export function RailCompactDemo() {
  const [theme, setTheme] = React.useState<"light" | "dark">("dark")

  return (
    <div className="flex h-[420px] overflow-hidden rounded-lg border border-border bg-background">
      <Rail
        activeId="settings"
        defaultTheme={theme}
        onThemeChange={setTheme}
        items={[
          {
            id: "docs",
            label: "Docs",
            icon: <span aria-hidden="true">D</span>,
            href: "#",
          },
          {
            id: "settings",
            label: "Settings",
            icon: <span aria-hidden="true">S</span>,
            href: "#",
          },
        ]}
        secondaryItems={[]}
        footerItems={[]}
      />
      <div className="flex flex-1 items-center justify-center p-6 text-meta-sm text-muted-foreground">
        Current theme: {theme}
      </div>
    </div>
  )
}
