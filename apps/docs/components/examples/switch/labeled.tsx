"use client"

import {
  Switch,
  SwitchContent,
  SwitchDescription,
  SwitchField,
  SwitchHeader,
  SwitchHint,
  SwitchLabel,
  SwitchThumb,
} from "@minthe/ui/switch"

export function SwitchLabeledDemo() {
  return (
    <SwitchField className="w-fit max-w-80" name="feedback">
      <Switch defaultChecked size="small">
        <SwitchThumb />
      </Switch>
      <SwitchContent>
        <SwitchHeader>
          <SwitchLabel>Page feedback</SwitchLabel>
          <SwitchHint>(Optional)</SwitchHint>
        </SwitchHeader>
        <SwitchDescription>
          Readers can rate each page and leave a comment.
        </SwitchDescription>
      </SwitchContent>
    </SwitchField>
  )
}
