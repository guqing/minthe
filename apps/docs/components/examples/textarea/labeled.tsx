"use client";

import { Textarea } from "@minthe-ui/ui/textarea";
import { Tooltip } from "@minthe-ui/ui/tooltip";

const LabeledExample = () => (
  <Textarea.Root className="w-60" name="description">
    <Textarea.Header>
      <Textarea.Label>
        Page description
        <Textarea.Optional>(Optional)</Textarea.Optional>
      </Textarea.Label>
      <Tooltip.Info>Search engines show this under the page title</Tooltip.Info>
    </Textarea.Header>
    <Textarea.Group>
      <Textarea.Control placeholder="What this page covers" />
    </Textarea.Group>
    <Textarea.Description>Keep it under 160 characters.</Textarea.Description>
  </Textarea.Root>
);

export default LabeledExample;