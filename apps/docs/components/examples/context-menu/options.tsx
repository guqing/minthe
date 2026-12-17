"use client"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuCheckboxItemIndicator,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuRadioItemIndicator,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"

const triggerClass =
  "flex h-36 w-full max-w-80 items-center justify-center rounded-box-6 bg-surface-main-surface-1 text-14-regular text-text-main-base shadow-weak outline-hidden focus-visible:shadow-weak-focus data-popup-open:bg-surface-hover-base forced-colors:border forced-colors:outline-0 forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[Highlight] forced-colors:focus-visible:outline-solid"

export function ContextMenuOptionsDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className={triggerClass} tabIndex={0}>
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuPortal>
        <ContextMenuPositioner>
          <ContextMenuPopup>
            <ContextMenuGroup>
              <ContextMenuLabel>Show</ContextMenuLabel>
              <ContextMenuCheckboxItem defaultChecked>
                <ContextMenuCheckboxItemIndicator />
                Hidden pages
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem>
                <ContextMenuCheckboxItemIndicator />
                Drafts
              </ContextMenuCheckboxItem>
            </ContextMenuGroup>
            <ContextMenuSeparator />
            <ContextMenuGroup>
              <ContextMenuLabel>Sort by</ContextMenuLabel>
              <ContextMenuRadioGroup defaultValue="name">
                <ContextMenuRadioItem value="name">
                  <ContextMenuRadioItemIndicator />
                  Name
                </ContextMenuRadioItem>
                <ContextMenuRadioItem value="updated">
                  <ContextMenuRadioItemIndicator />
                  Last updated
                </ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuGroup>
          </ContextMenuPopup>
        </ContextMenuPositioner>
      </ContextMenuPortal>
    </ContextMenu>
  )
}
