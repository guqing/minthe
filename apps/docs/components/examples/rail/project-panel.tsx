"use client"

import * as React from "react"
import { Rail } from "@minthe/ui/blocks/rail"

export function RailProjectPanelDemo() {
  const [project, setProject] = React.useState("docs")
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex h-[420px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <Rail
        activeId="write"
        projects={[
          { id: "docs", name: "Docs" },
          { id: "blog", name: "Blog" },
          { id: "changelog", name: "Changelog" },
        ]}
        activeProjectId={project}
        onProjectSelect={(projectId) => {
          setProject(projectId)
          setLastAction(`project: ${projectId}`)
        }}
        projectActions={[
          {
            id: "new-project",
            label: "New project",
            onSelect: () => setLastAction("new project"),
          },
        ]}
        onSearch={() => setLastAction("search")}
        onShortcuts={() => setLastAction("shortcuts")}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <p className="text-meta text-muted-foreground">Project switcher</p>
        <h3 className="text-subheading">Active project: {project}</h3>
        <p className="text-body text-muted-foreground">
          Open the project menu at the top of the rail to switch the active
          project. The menu reflects the controlled selection.
        </p>
        <p className="mt-auto text-meta-sm text-muted-foreground">
          Last action: {lastAction}
        </p>
      </div>
    </div>
  )
}
