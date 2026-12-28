"use client";

import { Switch } from "@minthe-ui/ui/switch";

const LabeledExample = () => (
  <Switch.Field className="w-fit max-w-80" name="feedback">
    <Switch.Root defaultChecked size="small">
      <Switch.Thumb />
    </Switch.Root>
    <Switch.Content>
      <Switch.Header>
        <Switch.Label>Page feedback</Switch.Label>
        <Switch.Hint>(Optional)</Switch.Hint>
      </Switch.Header>
      <Switch.Description>
        Readers can rate each page and leave a comment.
      </Switch.Description>
    </Switch.Content>
  </Switch.Field>
);

export default LabeledExample;