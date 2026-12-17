"use client"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function ContextMenuPlayground() {
  const code = [
    'import { ContextMenu, ContextMenuTrigger } from "@minthe/ui/context-menu"',
    "",
    "<ContextMenu>",
    "  <ContextMenuTrigger",
    '    className="flex h-36 w-full max-w-80 items-center justify-center rounded-box-6 bg-surface-main-surface-1 text-14-regular text-text-main-base shadow-weak outline-hidden focus-visible:shadow-weak-focus data-popup-open:bg-surface-hover-base"',
    "    tabIndex={0}",
    "  >",
    "    Right-click here",
    "  </ContextMenuTrigger>",
    "  <ContextMenuContent>",
    "    <ContextMenuItem>Rename</ContextMenuItem>",
    "    <ContextMenuItem>Duplicate</ContextMenuItem>",
    "    <ContextMenuItem>Copy link</ContextMenuItem>",
    "    <ContextMenuSeparator />",
    '    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>',
    "  </ContextMenuContent>",
    "</ContextMenu>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <ContextMenu>
          <ContextMenuTrigger
            className="flex h-36 w-full max-w-80 items-center justify-center rounded-box-6 bg-surface-main-surface-1 text-14-regular text-text-main-base shadow-weak outline-hidden focus-visible:shadow-weak-focus data-popup-open:bg-surface-hover-base"
            tabIndex={0}
          >
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Rename</ContextMenuItem>
            <ContextMenuItem>Duplicate</ContextMenuItem>
            <ContextMenuItem>Copy link</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      }
    />
  )
}
