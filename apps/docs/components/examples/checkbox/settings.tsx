"use client"

import { Checkbox } from "@minthe-ui/ui/checkbox";

const SettingsExample = () => (
  <div className="flex w-full max-w-90 flex-col gap-4">
    <Checkbox.Field name="comments" side="end" size="base">
      <Checkbox.Root defaultChecked>
        <Checkbox.Indicator />
      </Checkbox.Root>
      <Checkbox.Content>
        <Checkbox.Header>
          <Checkbox.Label>Comment emails</Checkbox.Label>
        </Checkbox.Header>
        <Checkbox.Description>
          Replies and mentions on your pages.
        </Checkbox.Description>
      </Checkbox.Content>
    </Checkbox.Field>
    <Checkbox.Field name="index" side="end" size="base">
      <Checkbox.Root>
        <Checkbox.Indicator />
      </Checkbox.Root>
      <Checkbox.Content>
        <Checkbox.Header>
          <Checkbox.Label>Search indexing</Checkbox.Label>
        </Checkbox.Header>
        <Checkbox.Description>
          Let search engines list this page.
        </Checkbox.Description>
      </Checkbox.Content>
    </Checkbox.Field>
  </div>
);

export default SettingsExample;
