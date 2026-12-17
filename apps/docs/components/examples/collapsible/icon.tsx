"use client"

import { ChevronDown } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"

export function CollapsibleIconDemo() {
  return (
    <Collapsible className="w-full max-w-md">
      <CollapsibleTrigger
        render={<Button variant="ghost" size="small" className="group" />}
        className="w-full justify-between"
      >
        Show changelog
        <ChevronDown
          aria-hidden="true"
          className="transition-transform group-data-[panel-open]:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="pt-2 text-body text-muted-foreground">
          Two fixes and one new component in this release.
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
