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
  const [status, setStatus] = React.useState("Draft intact")

  return (
    <div className="flex flex-col items-start gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="destructive" size="base" />}>
          Delete draft
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Delete draft?</PopoverTitle>
            <PopoverDescription>
              The draft will be removed from all collaborators.
            </PopoverDescription>
          </PopoverHeader>
          <div className="flex justify-end gap-2">
            <Button
              variant="secondary"
              size="small"
              onClick={() => {
                setStatus("Draft kept")
                setOpen(false)
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="small"
              onClick={() => {
                setStatus("Draft deleted")
                setOpen(false)
              }}
            >
              Delete
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
