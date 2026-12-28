"use client";

import { Button } from "@minthe-ui/ui/button";
import { Menu } from "@minthe-ui/ui/menu";

const SubmenuExample = () => (
  <Menu.Root>
    <Menu.Trigger
      render={
        <Button size="base" variant="secondary">
          Organize
        </Button>
      }
    />
    <Menu.Portal>
      <Menu.Positioner align="start">
        <Menu.Popup>
          <Menu.Item>Rename</Menu.Item>
          <Menu.SubmenuRoot>
            <Menu.SubmenuTrigger>Move to</Menu.SubmenuTrigger>
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Item>Getting started</Menu.Item>
                  <Menu.Item>Guides</Menu.Item>
                  <Menu.Item>API reference</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.SubmenuRoot>
          <Menu.Separator />
          <Menu.Item variant="destructive">Archive</Menu.Item>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
);

export default SubmenuExample;