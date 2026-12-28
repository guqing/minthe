"use client";

import { Button } from "@minthe-ui/ui/button";
import { Popover } from "@minthe-ui/ui/popover";
import { Switch } from "@minthe-ui/ui/switch";

const SettingsExample = () => (
  <Popover.Root>
    <Popover.Trigger
      render={
        <Button size="base" variant="secondary">
          Page settings
        </Button>
      }
    />
    <Popover.Portal>
      <Popover.Positioner align="start">
        <Popover.Popup className="w-72">
          <Popover.Header>
            <Popover.Title>Page settings</Popover.Title>
          </Popover.Header>
          <Switch.Field side="end">
            <Switch.Root defaultChecked size="small">
              <Switch.Thumb />
            </Switch.Root>
            <Switch.Content>
              <Switch.Header>
                <Switch.Label>Show in navigation</Switch.Label>
              </Switch.Header>
            </Switch.Content>
          </Switch.Field>
          <Switch.Field side="end">
            <Switch.Root size="small">
              <Switch.Thumb />
            </Switch.Root>
            <Switch.Content>
              <Switch.Header>
                <Switch.Label>Hide from search</Switch.Label>
              </Switch.Header>
            </Switch.Content>
          </Switch.Field>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
);

export default SettingsExample;