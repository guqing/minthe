"use client"

import { useState } from "react"
import {
  Collapsible,
  CollapsiblePanel,
} from "@minthe/ui/collapsible"
import {
  InputControl,
  InputGroup,
  InputHeader,
  InputLabel,
  InputRoot,
} from "@minthe/ui/input"
import {
  SwitchContent,
  SwitchDescription,
  SwitchField,
  SwitchHeader,
  SwitchLabel,
  SwitchThumb,
  Switch,
} from "@minthe/ui/switch"

export function CollapsibleSwitchDemo() {
  const [enabled, setEnabled] = useState(true)

  return (
    <Collapsible
      className="w-full max-w-90 overflow-hidden rounded-box-6 bg-surface-main-surface-1 shadow-weak forced-colors:border"
      open={enabled}
    >
      <SwitchField className="px-4 py-3" side="end">
        <Switch checked={enabled} onCheckedChange={setEnabled} size="base">
          <SwitchThumb />
        </Switch>
        <SwitchContent>
          <SwitchHeader>
            <SwitchLabel>Password protection</SwitchLabel>
          </SwitchHeader>
          <SwitchDescription>
            Readers need a password to view pages.
          </SwitchDescription>
        </SwitchContent>
      </SwitchField>
      <CollapsiblePanel>
        <div className="px-4 pb-4">
          <InputRoot name="password">
            <InputHeader>
              <InputLabel>Password</InputLabel>
            </InputHeader>
            <InputGroup size="base" surface={2}>
              <InputControl type="password" />
            </InputGroup>
          </InputRoot>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
