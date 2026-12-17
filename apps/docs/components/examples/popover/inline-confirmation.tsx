"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@minthe/ui/popover"

export function PopoverInlineConfirmationDemo() {
  const [open, setOpen] = React.useState(false)
  const [status, setStatus] = React.useState("Draft unpublished")

  return (
    <div className="flex flex-col items-start gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="secondary" size="base" />}>
          Publish changes
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Publish changes?</PopoverTitle>
            <PopoverDescription>
              The updated page will be visible to everyone in the workspace.
            </PopoverDescription>
          </PopoverHeader>
          <div className="flex justify-end gap-2">
            <Button
              variant="secondary"
              size="small"
              onClick={() => {
                setStatus("Draft unpublished")
                setOpen(false)
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="small"
              onClick={() => {
                setStatus("Changes published")
                setOpen(false)
              }}
            >
              Publish
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
