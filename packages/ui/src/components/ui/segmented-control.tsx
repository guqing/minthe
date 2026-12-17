"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { cn } from "@/lib/cn"

function SegmentedControl({
  className,
  ...props
}: ToggleGroupPrimitive.Props) {
  return (
    <ToggleGroupPrimitive
      data-slot="segmented-control"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md bg-muted p-0.5",
        className
      )}
      {...props}
    />
  )
}

function SegmentedControlItem({
  className,
  ...props
}: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="segmented-control-item"
      className={cn(
        "inline-flex h-7 items-center justify-center rounded-sm px-2 text-label text-muted-foreground transition-[background-color,box-shadow,color] outline-none",
        "hover:text-foreground focus-visible:shadow-focus-ring",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-pressed:bg-surface-raised data-pressed:text-foreground data-pressed:shadow-weak",
        className
      )}
      {...props}
    />
  )
}

export { SegmentedControl, SegmentedControlItem }
