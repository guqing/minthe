"use client"

import { Checkbox } from "@minthe-ui/ui/checkbox";

const LabeledExample = () => (
  <div className="flex w-fit max-w-80 flex-col gap-3">
    <Checkbox.Field name="updates">
      <Checkbox.Root defaultChecked>
        <Checkbox.Indicator />
      </Checkbox.Root>
      <Checkbox.Content>
        <Checkbox.Header>
          <Checkbox.Label>Product updates</Checkbox.Label>
          <Checkbox.Hint>(Optional)</Checkbox.Hint>
        </Checkbox.Header>
        <Checkbox.Description>
          A monthly email about new features.
        </Checkbox.Description>
      </Checkbox.Content>
    </Checkbox.Field>
    <Checkbox.Field disabled name="billing">
      <Checkbox.Root defaultChecked>
        <Checkbox.Indicator />
      </Checkbox.Root>
      <Checkbox.Content>
        <Checkbox.Header>
          <Checkbox.Label>Billing receipts</Checkbox.Label>
        </Checkbox.Header>
        <Checkbox.Description>
          Only owners can change this.
        </Checkbox.Description>
      </Checkbox.Content>
    </Checkbox.Field>
  </div>
);

export default LabeledExample;
