"use client"

import { Button } from "@minthe-ui/ui/button"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@minthe-ui/ui/collapsible"
import { InputControl, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe-ui/ui/input"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Button } from "@minthe-ui/ui/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@minthe-ui/ui/collapsible";
import { InputControl, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe-ui/ui/input";

const CollapsibleHero = () => (
  <Collapsible className="flex w-60 flex-col" defaultOpen>
    <CollapsibleTrigger
      render={
        <Button className="-ms-2.5 w-fit" size="small" variant="ghost">
          Advanced options
        </Button>
      }
    />
    <CollapsiblePanel>
      <div className="px-0.5 pt-2.5 pb-1">
        <InputRoot name="base-path">
          <InputHeader>
            <InputLabel>Base path</InputLabel>
          </InputHeader>
          <InputGroup size="base">
            <InputControl placeholder="/docs" />
          </InputGroup>
        </InputRoot>
      </div>
    </CollapsiblePanel>
  </Collapsible>
);`

export function CollapsiblePlayground() {
  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      ariaLabel="Collapsible demo"
      preview={
        <Collapsible className="flex w-60 flex-col" defaultOpen>
          <CollapsibleTrigger
            render={
              <Button className="-ms-2.5 w-fit" size="small" variant="ghost">
                Advanced options
              </Button>
            }
          />
          <CollapsiblePanel>
            <div className="px-0.5 pt-2.5 pb-1">
              <InputRoot name="base-path">
                <InputHeader>
                  <InputLabel>Base path</InputLabel>
                </InputHeader>
                <InputGroup size="base">
                  <InputControl placeholder="/docs" />
                </InputGroup>
              </InputRoot>
            </div>
          </CollapsiblePanel>
        </Collapsible>
      }
    />
  )
}
