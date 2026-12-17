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

export function PopoverControlledDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col items-start gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="secondary" size="base" />}>
          Toggle details
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Deployment</PopoverTitle>
            <PopoverDescription>Production · v1.8.0</PopoverDescription>
          </PopoverHeader>
          <p className="text-body text-muted-foreground">
            Deployed 12 minutes ago from the main branch.
          </p>
          <div className="flex justify-end">
            <Button
              variant="primary"
              size="small"
              onClick={() => setOpen(false)}
            >
              Done
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      <p className="text-meta-sm text-muted-foreground">
        Status: {open ? "open" : "closed"}
      </p>
    </div>
  )
}
