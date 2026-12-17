"use client"

import * as React from "react"
import {
  ShortcutDialog,
  type ShortcutSection,
} from "@minthe/ui/blocks/shortcut-dialog"
import { Button } from "@minthe/ui/button"

const sections: ShortcutSection[] = [
  {
    id: "writing",
    title: "Writing",
    rows: [
      { label: "Save draft", keys: ["⌘", "S"] },
      { label: "Insert link", keys: ["⌘", "K"] },
      { label: "Bold", keys: ["⌘", "B"] },
    ],
  },
  {
    id: "navigation",
    title: "Navigation",
    rows: [
      { label: "Open search", keys: ["⌘", "K"] },
      { label: "Toggle sidebar", keys: ["⌘", "\\"] },
    ],
  },
]

export function ShortcutDialogCustomSectionsDemo() {
  const [status, setStatus] = React.useState("Ready")

  return (
    <div className="flex flex-col gap-2">
      <ShortcutDialog
        trigger={
          <Button variant="secondary" size="base">
            Writing shortcuts
          </Button>
        }
        sections={sections}
        title="Writing shortcuts"
        description="Only writing and navigation keys are listed."
        placeholder="Filter shortcuts"
        emptyLabel="No matching shortcuts"
        enableShortcut={false}
        onOpenChange={(open) =>
          setStatus(open ? "Dialog opened" : "Dialog closed")
        }
      />
      <p className="text-meta-sm text-muted-foreground">
        Status: {status}
      </p>
    </div>
  )
}
