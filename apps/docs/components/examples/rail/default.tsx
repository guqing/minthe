"use client"

import * as React from "react"
import { Rail } from "@minthe/ui/blocks/rail"

export function RailDefaultDemo() {
  const [active, setActive] = React.useState("write")
  const [project, setProject] = React.useState("docs")
  const [theme, setTheme] = React.useState<"light" | "dark">("light")
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex h-[480px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <Rail
        activeId={active}
        onSelect={(item) => {
          setActive(item.id)
          setLastAction(`nav: ${item.label}`)
        }}
        projects={[
          { id: "docs", name: "Docs" },
          { id: "blog", name: "Blog" },
        ]}
        activeProjectId={project}
        onProjectSelect={(projectId) => {
          setProject(projectId)
          setLastAction(`project: ${projectId}`)
        }}
        theme={theme}
        onThemeChange={(next) => {
          setTheme(next)
          setLastAction(`theme: ${next}`)
        }}
        onSearch={() => setLastAction("search")}
        onShortcuts={() => setLastAction("shortcuts")}
        onSignOut={() => setLastAction("sign out")}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <p className="text-meta text-muted-foreground">Workspace canvas</p>
        <h3 className="text-subheading">Active section: {active}</h3>
        <p className="text-body text-muted-foreground">
          Hover an icon to see its tooltip. Open the project menu to switch
          projects, or the profile menu to change the theme.
        </p>
        <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-meta-sm">
          <dt className="text-muted-foreground">Project</dt>
          <dd className="text-foreground">{project}</dd>
          <dt className="text-muted-foreground">Theme</dt>
          <dd className="text-foreground">{theme}</dd>
          <dt className="text-muted-foreground">Last action</dt>
          <dd className="text-foreground">{lastAction}</dd>
        </dl>
      </div>
    </div>
  )
}
