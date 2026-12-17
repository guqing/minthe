"use client"

import { Button } from "@minthe/ui/button"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@minthe/ui/collapsible"
import { Input } from "@minthe/ui/input"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Button } from "@minthe/ui/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@minthe/ui/collapsible";
import { Input } from "@minthe/ui/input";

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
        <label className="flex flex-col gap-1.5">
          <span className="text-13-bold text-text-main-strong">Base path</span>
          <Input placeholder="/docs" />
        </label>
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
              <label className="flex flex-col gap-1.5">
                <span className="text-13-bold text-text-main-strong">
                  Base path
                </span>
                <Input placeholder="/docs" />
              </label>
            </div>
          </CollapsiblePanel>
        </Collapsible>
      }
    />
  )
}
