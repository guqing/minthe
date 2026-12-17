"use client"

import { ChevronDown } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"

export function CollapsibleDemo() {
  return (
    <Collapsible className="w-full max-w-md">
      <CollapsibleTrigger
        render={<Button variant="secondary" size="base" />}
      >
        Advanced settings
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-1 pt-2 text-body text-muted-foreground">
          <p>Search indexing is enabled for this site.</p>
          <p>Pages are rebuilt on every push to the main branch.</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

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
