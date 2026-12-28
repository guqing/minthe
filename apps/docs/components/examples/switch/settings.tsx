"use client";

import { Switch } from "@minthe-ui/ui/switch";

const SettingsExample = () => (
  <div className="flex w-full max-w-90 flex-col divide-y divide-stroke-main-base rounded-box-6 bg-surface-main-surface-0 shadow-weak forced-colors:border">
    <Switch.Field
      className="px-4 py-3"
      name="navigation"
      side="end"
      size="base"
    >
      <Switch.Root defaultChecked size="small">
        <Switch.Thumb />
      </Switch.Root>
      <Switch.Content>
        <Switch.Header>
          <Switch.Label>Show navigation</Switch.Label>
        </Switch.Header>
      </Switch.Content>
    </Switch.Field>
    <Switch.Field className="px-4 py-3" name="feedback" side="end" size="base">
      <Switch.Root defaultChecked size="small">
        <Switch.Thumb />
      </Switch.Root>
      <Switch.Content>
        <Switch.Header>
          <Switch.Label>Page feedback</Switch.Label>
        </Switch.Header>
        <Switch.Description>Readers can rate each page.</Switch.Description>
      </Switch.Content>
    </Switch.Field>
    <Switch.Field className="px-4 py-3" name="narration" side="end" size="base">
      <Switch.Root size="small">
        <Switch.Thumb />
      </Switch.Root>
      <Switch.Content>
        <Switch.Header>
          <Switch.Label>Audio narration</Switch.Label>
        </Switch.Header>
      </Switch.Content>
    </Switch.Field>
  </div>
);

export default SettingsExample;