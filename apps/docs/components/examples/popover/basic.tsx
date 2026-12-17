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

export function PopoverBasicDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col items-start gap-2">
      <Popover onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="secondary" size="base" />}>
          Open popover
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Project details</PopoverTitle>
            <PopoverDescription>Last updated today.</PopoverDescription>
          </PopoverHeader>
          <p className="text-body text-muted-foreground">
            The popover stays anchored to its trigger while you scroll or
            resize the page.
          </p>
        </PopoverContent>
      </Popover>
      <p className="text-meta-sm text-muted-foreground">
        Status: {open ? "open" : "closed"}
      </p>
    </div>
  )
}
