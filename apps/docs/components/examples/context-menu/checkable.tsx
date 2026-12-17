"use client"

import * as React from "react"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"

export function ContextMenuCheckableDemo() {
  const [lastAction, setLastAction] = React.useState("none")
  const [alwaysOnTop, setAlwaysOnTop] = React.useState(false)
  const [sort, setSort] = React.useState("name")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <ContextMenu>
        <ContextMenuTrigger className="w-full">
          <div className="flex min-h-28 items-center justify-center rounded-lg border border-border bg-surface-raised p-4 text-body text-muted-foreground select-none">
            Right-click to choose a view
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuLabel>View</ContextMenuLabel>
            <ContextMenuItem onClick={() => setLastAction("Open in new tab")}>
              Open in new tab
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem
            checked={alwaysOnTop}
            onCheckedChange={(checked) => setAlwaysOnTop(Boolean(checked))}
          >
            Always on top
          </ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuRadioGroup
            value={sort}
            onValueChange={(value) => setSort(String(value))}
          >
            <ContextMenuLabel>Sort by</ContextMenuLabel>
            <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
            <ContextMenuRadioItem value="updated">Updated</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction} · On top: {alwaysOnTop ? "yes" : "no"} · Sort:{" "}
        {sort}
      </p>
    </div>
  )
}
