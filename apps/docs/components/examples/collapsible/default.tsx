"use client"

import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"

export function CollapsibleDefaultDemo() {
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
