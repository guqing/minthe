"use client"

import * as React from "react"
import { FileText } from "lucide-react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"

export function ContextMenuCardActionsDemo() {
  const [lastAction, setLastAction] = React.useState("none")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <ContextMenu>
        <ContextMenuTrigger className="w-full">
          <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-raised p-3 select-none">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-icon">
              <FileText className="size-4" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-label text-foreground">
                Quarterly report.pdf
              </span>
              <span className="text-meta-sm text-muted-foreground">
                2.4 MB · Updated today
              </span>
            </span>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={() => setLastAction("Open")}>Open</ContextMenuItem>
          <ContextMenuItem onClick={() => setLastAction("Rename")}>
            Rename
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem onClick={() => setLastAction("Delete")}>
            Delete
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction}
      </p>
    </div>
  )
}
