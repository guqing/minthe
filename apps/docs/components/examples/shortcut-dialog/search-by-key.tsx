"use client"

import * as React from "react"
import {
  ShortcutDialog,
  type ShortcutSection,
} from "@minthe/ui/blocks/shortcut-dialog"
import { Button } from "@minthe/ui/button"

const sections: ShortcutSection[] = [
  {
    id: "formatting",
    title: "Formatting",
    rows: [
      { label: "Bold", keys: ["⌘", "B"] },
      { label: "Inline code", keys: ["⌘", "E"] },
      { label: "Insert link", keys: ["⌘", "K"] },
    ],
  },
  {
    id: "editor",
    title: "Editor",
    rows: [
      { label: "Toggle source", keys: ["⌘", "⇧", "S"] },
      { label: "Find in source", keys: ["⌘", "F"] },
    ],
  },
]

export function ShortcutDialogSearchByKeyDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-2">
      <ShortcutDialog
        trigger={
          <Button variant="secondary" size="base">
            Search shortcuts by key
          </Button>
        }
        sections={sections}
        title="Editing shortcuts"
        description="Type ⌘ K or Shift S to match by key combination."
        enableShortcut={false}
        onOpenChange={setOpen}
      />
      <p className="text-meta-sm text-muted-foreground">
        Open the dialog and type a key combination such as ⌘ K. State:{" "}
        {open ? "open" : "closed"}
      </p>
    </div>
  )
}
