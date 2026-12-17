"use client"

import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuSeparator,
  ContextMenuSubmenuRoot,
  ContextMenuSubmenuTrigger,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"

const triggerClass =
  "flex h-36 w-full max-w-80 items-center justify-center rounded-box-6 bg-surface-main-surface-1 text-14-regular text-text-main-base shadow-weak outline-hidden focus-visible:shadow-weak-focus data-popup-open:bg-surface-hover-base forced-colors:border forced-colors:outline-0 forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[Highlight] forced-colors:focus-visible:outline-solid"

export function ContextMenuSubmenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className={triggerClass} tabIndex={0}>
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuPortal>
        <ContextMenuPositioner>
          <ContextMenuPopup>
            <ContextMenuItem>Rename</ContextMenuItem>
            <ContextMenuSubmenuRoot>
              <ContextMenuSubmenuTrigger>Move to</ContextMenuSubmenuTrigger>
              <ContextMenuPortal>
                <ContextMenuPositioner>
                  <ContextMenuPopup>
                    <ContextMenuItem>Getting started</ContextMenuItem>
                    <ContextMenuItem>Guides</ContextMenuItem>
                    <ContextMenuItem>API reference</ContextMenuItem>
                  </ContextMenuPopup>
                </ContextMenuPositioner>
              </ContextMenuPortal>
            </ContextMenuSubmenuRoot>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuPopup>
        </ContextMenuPositioner>
      </ContextMenuPortal>
    </ContextMenu>
  )
}
