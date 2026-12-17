"use client"

import * as React from "react"
import { Autocomplete } from "@base-ui/react/autocomplete"
import { cn } from "@/lib/cn"

export type CommandItemData = {
  value: string
  label: string
  icon?: React.ReactNode
  shortcut?: React.ReactNode
  onSelect?: () => void
}

export type CommandProps = {
  items: CommandItemData[]
  placeholder?: string
  emptyText?: React.ReactNode
  className?: string
  inputClassName?: string
  onSelect?: (item: CommandItemData) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

function Command({
  items,
  placeholder = "Search...",
  emptyText = "No results",
  className,
  inputClassName,
  onSelect,
  ...props
}: CommandProps) {
  return (
    <Autocomplete.Root
      items={items}
      itemToStringValue={(item) => item.label}
      {...props}
    >
      <Autocomplete.Input
        data-slot="command-input"
        placeholder={placeholder}
        className={cn(
          "h-9 w-full rounded-md border border-input bg-surface-raised px-2.5 text-body shadow-weak outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:shadow-focus-ring",
          inputClassName
        )}
      />
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={4} className="isolate z-50">
          <Autocomplete.Popup
            data-slot="command-content"
            className={cn(
              "z-50 flex max-h-80 w-(--anchor-width) min-w-56 flex-col overflow-hidden rounded-lg bg-popover p-1 text-body text-popover-foreground shadow-base outline-none",
              className
            )}
          >
            <Autocomplete.Empty
              data-slot="command-empty"
              className="px-2 py-3 text-meta-sm text-muted-foreground"
            >
              {emptyText}
            </Autocomplete.Empty>
            <Autocomplete.List
              data-slot="command-list"
              className="flex flex-col gap-0.5 overflow-y-auto"
            >
              {(item: CommandItemData) => (
                <Autocomplete.Item
                  key={item.value}
                  value={item}
                  data-slot="command-item"
                  className="flex h-8 cursor-default items-center gap-2 rounded-sm px-2 text-body text-muted-foreground outline-none data-highlighted:bg-accent data-highlighted:text-foreground"
                  onClick={() => {
                    item.onSelect?.()
                    onSelect?.(item)
                  }}
                >
                  {item.icon ? (
                    <span className="shrink-0 text-icon [&_svg]:size-4">
                      {item.icon}
                    </span>
                  ) : null}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.shortcut ? (
                    <span className="shrink-0 text-meta-sm text-muted-foreground">
                      {item.shortcut}
                    </span>
                  ) : null}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}

export { Command }
