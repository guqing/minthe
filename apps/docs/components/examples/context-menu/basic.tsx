"use client"

import * as React from "react"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"

export function ContextMenuBasicDemo() {
  const [lastAction, setLastAction] = React.useState("none")
  const [grid, setGrid] = React.useState(true)

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <ContextMenu>
        <ContextMenuTrigger className="w-full">
          <div className="flex min-h-28 items-center justify-center rounded-lg border border-border bg-surface-raised p-4 text-body text-muted-foreground select-none">
            Right-click anywhere in this area
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuLabel>Actions</ContextMenuLabel>
            <ContextMenuItem onClick={() => setLastAction("Duplicate")}>
              Duplicate
            </ContextMenuItem>
            <ContextMenuItem onClick={() => setLastAction("Rename")}>
              Rename
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem
            checked={grid}
            onCheckedChange={(checked) => setGrid(Boolean(checked))}
          >
            Show grid
          </ContextMenuCheckboxItem>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction} · Grid: {grid ? "shown" : "hidden"}
      </p>
    </div>
  )
}
