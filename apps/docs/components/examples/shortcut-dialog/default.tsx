"use client"

import * as React from "react"
import { ShortcutDialog } from "@minthe/ui/blocks/shortcut-dialog"
import { Button } from "@minthe/ui/button"

export function ShortcutDialogDefaultDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-2">
      <ShortcutDialog
        trigger={
          <Button variant="secondary" size="base">
            Keyboard shortcuts
          </Button>
        }
        onOpenChange={setOpen}
      />
      <p className="text-meta-sm text-muted-foreground">
        Click the button or press ? on this page to open the dialog. State:{" "}
        {open ? "open" : "closed"}
      </p>
    </div>
  )
}
