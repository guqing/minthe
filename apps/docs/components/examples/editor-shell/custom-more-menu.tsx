"use client"

import * as React from "react"
import { Copy, SquareCode, Trash2 } from "lucide-react"
import {
  EditorShell,
  type EditorMoreItem,
} from "@minthe/ui/blocks/editor-shell"

const moreItems: EditorMoreItem[] = [
  {
    id: "source",
    label: "Source mode",
    icon: <SquareCode />,
    shortcut: "⌘⇧S",
  },
  { id: "duplicate", label: "Duplicate page", icon: <Copy /> },
  { id: "archive", label: "Archive page", icon: <Trash2 />, danger: true },
]

export function EditorShellCustomMoreMenuDemo() {
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <EditorShell
        className="h-[460px] w-full"
        defaultTitle="Pricing"
        showTrialBar={false}
        moreItems={moreItems}
        onMoreAction={(id) => setLastAction(`more: ${id}`)}
        body={
          <p className="text-body text-muted-foreground">
            Open the More menu in the top bar to pick a custom action. Last
            action: {lastAction}.
          </p>
        }
      />
    </div>
  )
}
