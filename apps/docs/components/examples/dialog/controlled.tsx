"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@minthe/ui/dialog"
import { Button } from "@minthe/ui/button"

export function DialogControlledDemo() {
  const [open, setOpen] = React.useState(false)
  const [result, setResult] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          size="base"
          onClick={() => setOpen(true)}
        >
          Open from toolbar
        </Button>
        <span className="text-meta-sm text-muted-foreground">
          State: {open ? "open" : "closed"}
        </span>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Archive this page?</DialogTitle>
            <DialogDescription>
              Archived pages stay available in the sidebar under Archive.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="secondary"
              size="base"
              onClick={() => {
                setResult("Cancelled")
                setOpen(false)
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="base"
              onClick={() => {
                setResult("Archived")
                setOpen(false)
              }}
            >
              Archive page
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p className="text-meta-sm text-muted-foreground">Result: {result}</p>
    </div>
  )
}
