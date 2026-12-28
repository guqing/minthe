"use client"

import { ContextMenu } from "@minthe-ui/ui/context-menu";

const OptionsExample = () => (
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
          <ContextMenu.Group>
            <ContextMenu.GroupLabel>Show</ContextMenu.GroupLabel>
            <ContextMenu.CheckboxItem defaultChecked>
              <ContextMenu.CheckboxItemIndicator />
              Hidden pages
            </ContextMenu.CheckboxItem>
            <ContextMenu.CheckboxItem>
              <ContextMenu.CheckboxItemIndicator />
              Drafts
            </ContextMenu.CheckboxItem>
          </ContextMenu.Group>
          <ContextMenu.Separator />
          <ContextMenu.Group>
            <ContextMenu.GroupLabel>Sort by</ContextMenu.GroupLabel>
            <ContextMenu.RadioGroup defaultValue="name">
              <ContextMenu.RadioItem value="name">
                <ContextMenu.RadioItemIndicator />
                Name
              </ContextMenu.RadioItem>
              <ContextMenu.RadioItem value="updated">
                <ContextMenu.RadioItemIndicator />
                Last updated
              </ContextMenu.RadioItem>
            </ContextMenu.RadioGroup>
          </ContextMenu.Group>
        </ContextMenu.Popup>
      </ContextMenu.Positioner>
    </ContextMenu.Portal>
  </ContextMenu.Root>
);

export default OptionsExample;
