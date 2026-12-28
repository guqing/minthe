"use client";

import { Switch } from "@minthe-ui/ui/switch";

const DisabledExample = () => (
  <Switch.Field className="w-fit max-w-80" disabled name="sso">
    <Switch.Root size="small">
      <Switch.Thumb />
    </Switch.Root>
    <Switch.Content>
      <Switch.Header>
        <Switch.Label>Require SSO</Switch.Label>
      </Switch.Header>
      <Switch.Description>
        Single sign-on is available on the Enterprise plan.
      </Switch.Description>
    </Switch.Content>
  </Switch.Field>
);

export default DisabledExample;