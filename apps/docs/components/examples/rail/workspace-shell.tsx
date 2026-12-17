"use client"

import * as React from "react"
import { Rail } from "@minthe/ui/blocks/rail"

export function RailWorkspaceShellDemo() {
  const [active, setActive] = React.useState("write")
  const [event, setEvent] = React.useState("Ready")

  return (
    <div className="flex h-[360px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <Rail
        activeId={active}
        onSelect={(item) => {
          setActive(item.id)
          setEvent(`Opened ${item.label}`)
        }}
        onSearch={() => setEvent("Search opened")}
      />
      <main className="flex min-w-0 flex-1 flex-col gap-3 p-6">
        <p className="text-meta text-muted-foreground">Workspace</p>
        <h3 className="text-subheading">
          {active === "write" ? "Writing" : active}
        </h3>
        <p className="text-body text-muted-foreground">
          The rail pins to the left edge and the canvas takes the remaining
          width.
        </p>
        <p className="mt-auto text-meta-sm text-muted-foreground">{event}</p>
      </main>
    </div>
  )
}
