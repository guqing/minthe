"use client";

import { Collapsible } from "@minthe-ui/ui/collapsible";
import { Input } from "@minthe-ui/ui/input";
import { Switch } from "@minthe-ui/ui/switch";
import { useState } from "react";

const SwitchExample = () => {
  const [enabled, setEnabled] = useState(true);

  return (
    <Collapsible.Root
      className="w-full max-w-90 overflow-hidden rounded-box-6 bg-surface-main-surface-1 shadow-weak forced-colors:border"
      open={enabled}
    >
      <Switch.Field className="px-4 py-3" side="end">
        <Switch.Root checked={enabled} onCheckedChange={setEnabled} size="base">
          <Switch.Thumb />
        </Switch.Root>
        <Switch.Content>
          <Switch.Header>
            <Switch.Label>Password protection</Switch.Label>
          </Switch.Header>
          <Switch.Description>
            Readers need a password to view pages.
          </Switch.Description>
        </Switch.Content>
      </Switch.Field>
      <Collapsible.Panel>
        <div className="px-4 pb-4">
          <Input.Root name="password">
            <Input.Header>
              <Input.Label>Password</Input.Label>
            </Input.Header>
            <Input.Group size="base" surface={2}>
              <Input.Control type="password" />
            </Input.Group>
          </Input.Root>
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
};

export default SwitchExample;
