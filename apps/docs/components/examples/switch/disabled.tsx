"use client"

import {
  Switch,
  SwitchContent,
  SwitchDescription,
  SwitchField,
  SwitchHeader,
  SwitchLabel,
  SwitchThumb,
} from "@minthe/ui/switch"

export function SwitchDisabledDemo() {
  return (
    <SwitchField className="w-fit max-w-80" disabled name="sso">
      <Switch size="small">
        <SwitchThumb />
      </Switch>
      <SwitchContent>
        <SwitchHeader>
          <SwitchLabel>Require SSO</SwitchLabel>
        </SwitchHeader>
        <SwitchDescription>
          Single sign-on is available on the Enterprise plan.
        </SwitchDescription>
      </SwitchContent>
    </SwitchField>
  )
}
