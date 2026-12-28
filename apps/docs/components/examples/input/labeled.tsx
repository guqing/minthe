"use client";

import { Input } from "@minthe-ui/ui/input";
import { Tooltip } from "@minthe-ui/ui/tooltip";

const LabeledExample = () => (
  <Input.Root className="w-full max-w-60" name="domain">
    <Input.Header>
      <Input.Label>
        Custom domain
        <Input.Optional>(Optional)</Input.Optional>
      </Input.Label>
      <Tooltip.Info>Public address of your docs</Tooltip.Info>
    </Input.Header>
    <Input.Group size="base">
      <Input.Control autoComplete="url" placeholder="docs.acme.com" />
    </Input.Group>
    <Input.Description>Add a CNAME record first.</Input.Description>
  </Input.Root>
);

export default LabeledExample;