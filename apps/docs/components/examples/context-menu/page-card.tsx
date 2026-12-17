"use client"

import { Copy, Link, Pencil, Trash2 } from "lucide-react"
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"

const triggerClass =
  "flex h-36 w-full max-w-80 flex-col items-center justify-center gap-1 rounded-box-6 bg-surface-main-surface-1 shadow-weak outline-hidden focus-visible:shadow-weak-focus data-popup-open:bg-surface-hover-base forced-colors:border forced-colors:outline-0 forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[Highlight] forced-colors:focus-visible:outline-solid"

export function ContextMenuPageCardDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className={triggerClass} tabIndex={0}>
        <span className="text-14-bold text-text-main-strong">Quickstart</span>
        <span className="text-14-regular text-text-main-weak">
          Updated 2 days ago
        </span>
      </ContextMenuTrigger>
      <ContextMenuPortal>
        <ContextMenuPositioner>
          <ContextMenuPopup>
            <ContextMenuItem>
              <Pencil aria-hidden="true" />
              Edit page
            </ContextMenuItem>
            <ContextMenuItem>
              <Copy aria-hidden="true" />
              Duplicate
            </ContextMenuItem>
            <ContextMenuItem>
              <Link aria-hidden="true" />
              Copy link
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <Trash2 aria-hidden="true" />
              Delete page
            </ContextMenuItem>
          </ContextMenuPopup>
        </ContextMenuPositioner>
      </ContextMenuPortal>
    </ContextMenu>
  )
}
