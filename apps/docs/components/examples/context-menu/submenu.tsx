"use client"

import { ContextMenu } from "@minthe-ui/ui/context-menu";

const SubmenuExample = () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger
      className="flex h-36 w-full max-w-80 items-center justify-center rounded-box-6 bg-surface-main-surface-1 text-14-regular text-text-main-base shadow-weak outline-hidden focus-visible:shadow-weak-focus data-popup-open:bg-surface-hover-base forced-colors:border forced-colors:outline-0 forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[Highlight] forced-colors:focus-visible:outline-solid"
      tabIndex={0}
    >
      Right-click here
    </ContextMenu.Trigger>
    <ContextMenu.Portal>
      <ContextMenu.Positioner>
        <ContextMenu.Popup>
          <ContextMenu.Item>Rename</ContextMenu.Item>
          <ContextMenu.SubmenuRoot>
            <ContextMenu.SubmenuTrigger>Move to</ContextMenu.SubmenuTrigger>
            <ContextMenu.Portal>
              <ContextMenu.Positioner>
                <ContextMenu.Popup>
                  <ContextMenu.Item>Getting started</ContextMenu.Item>
                  <ContextMenu.Item>Guides</ContextMenu.Item>
                  <ContextMenu.Item>API reference</ContextMenu.Item>
                </ContextMenu.Popup>
              </ContextMenu.Positioner>
            </ContextMenu.Portal>
          </ContextMenu.SubmenuRoot>
          <ContextMenu.Separator />
          <ContextMenu.Item variant="destructive">Delete</ContextMenu.Item>
        </ContextMenu.Popup>
      </ContextMenu.Positioner>
    </ContextMenu.Portal>
  </ContextMenu.Root>
);

export default SubmenuExample;
