"use client";

import { Button } from "@minthe-ui/ui/button";
import { Menu } from "@minthe-ui/ui/menu";

const ViewOptionsExample = () => (
  <Menu.Root>
    <Menu.Trigger
      render={
        <Button size="base" variant="secondary">
          View
        </Button>
      }
    />
    <Menu.Portal>
      <Menu.Positioner align="start">
        <Menu.Popup>
          <Menu.CheckboxItem defaultChecked>
            Line numbers
            <Menu.CheckboxItemSwitch />
          </Menu.CheckboxItem>
          <Menu.CheckboxItem>
            Word wrap
            <Menu.CheckboxItemSwitch />
          </Menu.CheckboxItem>
          <Menu.Separator />
          <Menu.CheckboxItem defaultChecked>
            Navigation
            <Menu.CheckboxItemIndicator side="end" />
          </Menu.CheckboxItem>
          <Menu.CheckboxItem>
            Page history
            <Menu.CheckboxItemIndicator side="end" />
          </Menu.CheckboxItem>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
);

export default ViewOptionsExample;