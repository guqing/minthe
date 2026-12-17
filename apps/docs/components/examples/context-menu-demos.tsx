"use client"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"

export function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex min-h-28 w-full max-w-sm items-center justify-center rounded-lg border border-border bg-surface-raised p-4 text-body text-muted-foreground select-none">
        Right-click anywhere in this area
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuItem>Duplicate</ContextMenuItem>
          <ContextMenuItem>Rename</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem defaultChecked>
          Show grid
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export function ContextMenuCheckableDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex min-h-28 w-full max-w-sm items-center justify-center rounded-lg border border-border bg-surface-raised p-4 text-body text-muted-foreground select-none">
        Right-click to choose a view
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>View</ContextMenuLabel>
          <ContextMenuItem>Open in new tab</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem>Always on top</ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
