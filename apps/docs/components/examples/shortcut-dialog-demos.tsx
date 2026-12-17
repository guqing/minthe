"use client"

import * as React from "react"
import { ShortcutDialog } from "@minthe/ui/blocks/shortcut-dialog"
import { Button } from "@minthe/ui/button"

export function ShortcutDialogDemo() {
  return (
    <div className="flex flex-col gap-2">
      <ShortcutDialog
        trigger={
          <Button variant="secondary" size="base">
            Keyboard shortcuts
          </Button>
        }
      />
      <p className="text-meta-sm text-muted-foreground">
        Click the button or press ? on this page to open the dialog.
      </p>
    </div>
  )
}

export function ShortcutDialogOpenDemo() {
  return (
    <div className="flex flex-col gap-2">
      <ShortcutDialog
        defaultOpen
        enableShortcut={false}
        title="Keyboard shortcuts"
        description="Search across General, Sidebar, Editor, and Formatting."
      />
      <p className="text-meta-sm text-muted-foreground">
        The dialog opens by default for static previews.
      </p>
    </div>
  )
}
