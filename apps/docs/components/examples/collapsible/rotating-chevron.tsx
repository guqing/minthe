"use client"

import { ChevronDown } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"

export function CollapsibleRotatingChevronDemo() {
  return (
    <Collapsible className="w-full max-w-md">
      <CollapsibleTrigger
        render={<Button variant="ghost" size="small" className="group" />}
        className="w-full justify-between"
      >
        Show release history
        <ChevronDown
          aria-hidden="true"
          className="transition-transform group-data-[panel-open]:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-1 pt-2 text-body text-muted-foreground">
          <p>1.4.0 — Added paged docs tables.</p>
          <p>1.3.0 — Added API field disclosures.</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
