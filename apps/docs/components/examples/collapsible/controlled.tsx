"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"

export function CollapsibleControlledDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger
          render={<Button variant="secondary" size="base" />}
        >
          Deployment options
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="pt-2 text-body text-muted-foreground">
            Enable preview deployments for every pull request before merging.
          </div>
        </CollapsibleContent>
      </Collapsible>
      <p className="text-meta-sm text-muted-foreground">
        Status: {open ? "expanded" : "collapsed"}
      </p>
    </div>
  )
}
