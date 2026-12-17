"use client"

import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"
import { InputControl, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe/ui/input"

export function CollapsibleAdvancedOptionsDemo() {
  return (
    <Collapsible className="flex w-60 flex-col">
      <CollapsibleTrigger
        render={
          <Button
            className="w-fit"
            iconLeft={<CollapsibleIcon />}
            size="small"
            variant="ghost"
          >
            Advanced options
          </Button>
        }
      />
      <CollapsiblePanel>
        <div className="px-0.5 pt-2.5 pb-1">
          <InputRoot name="branch">
            <InputHeader>
              <InputLabel>Deploy branch</InputLabel>
            </InputHeader>
            <InputGroup size="base">
              <InputControl defaultValue="main" />
            </InputGroup>
          </InputRoot>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
