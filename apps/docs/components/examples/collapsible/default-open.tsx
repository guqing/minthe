"use client"

import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"

export function CollapsibleDefaultOpenDemo() {
  return (
    <Collapsible defaultOpen className="w-full max-w-md">
      <CollapsibleTrigger
        render={<Button variant="ghost" size="small" />}
      >
        Release notes
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="rounded-lg border border-border bg-card p-3 text-body text-muted-foreground">
          Version 1.4 adds docs tables and API field cards.
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
