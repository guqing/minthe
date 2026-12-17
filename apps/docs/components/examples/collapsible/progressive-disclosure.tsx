"use client"

import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"

export function CollapsibleProgressiveDisclosureDemo() {
  return (
    <Collapsible className="w-full max-w-md">
      <CollapsibleTrigger
        render={<Button variant="secondary" size="base" />}
      >
        Advanced publishing
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-1 pt-2 text-body text-muted-foreground">
          <p>Canonical URLs strip query parameters from duplicate pages.</p>
          <p>Sitemap generation runs after every successful deploy.</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
