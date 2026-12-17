"use client"

import * as React from "react"
import { ShortcutDialog } from "@minthe/ui/blocks/shortcut-dialog"
import { Button } from "@minthe/ui/button"

export function ShortcutDialogOpenDemo() {
  const [open, setOpen] = React.useState(true)

  return (
    <div className="flex flex-col gap-2">
      <ShortcutDialog
        defaultOpen
        enableShortcut={false}
        trigger={
          <Button variant="secondary" size="base">
            Open shortcuts
          </Button>
        }
        title="Keyboard shortcuts"
        description="Search across General, Sidebar, Editor, and Formatting."
        onOpenChange={setOpen}
      />
      <p className="text-meta-sm text-muted-foreground">
        The dialog opens by default for previews. State:{" "}
        {open ? "open" : "closed"}
      </p>
    </div>
  )
}
