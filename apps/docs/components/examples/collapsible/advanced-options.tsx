"use client"

import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"
import { Input } from "@minthe/ui/input"

export function CollapsibleAdvancedOptionsDemo() {
  return (
    <Collapsible className="flex w-60 flex-col">
      <CollapsibleTrigger
        render={
          <Button className="w-fit" size="small" variant="ghost">
            <CollapsibleIcon />
            Advanced options
          </Button>
        }
      />
      <CollapsiblePanel>
        <div className="px-0.5 pt-2.5 pb-1">
          <label className="flex flex-col gap-1.5">
            <span className="text-13-bold text-text-main-strong">
              Deploy branch
            </span>
            <Input defaultValue="main" />
          </label>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
