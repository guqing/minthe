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

export function SwitchSettingsDemo() {
  return (
    <div className="flex w-full max-w-90 flex-col divide-y divide-stroke-main-base rounded-box-6 bg-surface-main-surface-0 shadow-weak forced-colors:border">
      <SwitchField
        className="px-4 py-3"
        name="navigation"
        side="end"
        size="base"
      >
        <Switch defaultChecked size="small">
          <SwitchThumb />
        </Switch>
        <SwitchContent>
          <SwitchHeader>
            <SwitchLabel>Show navigation</SwitchLabel>
          </SwitchHeader>
        </SwitchContent>
      </SwitchField>
      <SwitchField className="px-4 py-3" name="feedback" side="end" size="base">
        <Switch defaultChecked size="small">
          <SwitchThumb />
        </Switch>
        <SwitchContent>
          <SwitchHeader>
            <SwitchLabel>Page feedback</SwitchLabel>
          </SwitchHeader>
          <SwitchDescription>Readers can rate each page.</SwitchDescription>
        </SwitchContent>
      </SwitchField>
      <SwitchField className="px-4 py-3" name="narration" side="end" size="base">
        <Switch size="small">
          <SwitchThumb />
        </Switch>
        <SwitchContent>
          <SwitchHeader>
            <SwitchLabel>Audio narration</SwitchLabel>
          </SwitchHeader>
        </SwitchContent>
      </SwitchField>
    </div>
  )
}
