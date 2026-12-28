"use client";

import { Button } from "@minthe-ui/ui/button";
import { Menu } from "@minthe-ui/ui/menu";

const SortExample = () => (
  <Menu.Root>
    <Menu.Trigger
      render={
        <Button size="base" variant="secondary">
          Sort
        </Button>
      }
    />
    <Menu.Portal>
      <Menu.Positioner align="start">
        <Menu.Popup className="max-w-75">
          <Menu.RadioGroup defaultValue="updated">
            <Menu.RadioItem value="updated">
              <Menu.RadioItemIndicator />
              Last updated
              <Menu.ItemDescription>Recently edited first</Menu.ItemDescription>
            </Menu.RadioItem>
            <Menu.RadioItem value="views">
              <Menu.RadioItemIndicator />
              Most viewed
              <Menu.ItemDescription>
                Views in the last 30 days
              </Menu.ItemDescription>
            </Menu.RadioItem>
            <Menu.RadioItem value="title">
              <Menu.RadioItemIndicator />
              Title
              <Menu.ItemDescription>A to Z</Menu.ItemDescription>
            </Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
);

export default SortExample;