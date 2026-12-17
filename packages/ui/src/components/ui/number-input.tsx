"use client"

import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "@/lib/cn"

const NumberInputContext = React.createContext<{ invalid?: boolean }>({})

function NumberInput({
  className,
  invalid,
  ...props
}: NumberFieldPrimitive.Root.Props & { invalid?: boolean }) {
  return (
    <NumberInputContext.Provider value={{ invalid }}>
      <NumberFieldPrimitive.Root
        data-slot="number-input"
        data-component="number-input"
        className={cn("flex w-full flex-col gap-1.5", className)}
        {...props}
      />
    </NumberInputContext.Provider>
  )
}

function NumberInputGroup({
  className,
  ...props
}: NumberFieldPrimitive.Group.Props) {
  const context = React.useContext(NumberInputContext)
  return (
    <NumberFieldPrimitive.Group
      data-slot="number-input-group"
      data-invalid={context.invalid ? "" : undefined}
      aria-invalid={context.invalid || undefined}
      className={cn(
        "inline-flex h-8 w-full items-stretch overflow-hidden rounded-md border border-input bg-surface-raised shadow-weak transition-[color,box-shadow,border-color]",
        "focus-within:border-ring focus-within:shadow-focus-ring",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "data-invalid:border-destructive data-invalid:shadow-weak-destructive",
        "aria-invalid:border-destructive aria-invalid:shadow-weak-destructive",
        className
      )}
      {...props}
    />
  )
}

function NumberInputInput({
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: NumberFieldPrimitive.Input.Props) {
  const context = React.useContext(NumberInputContext)
  return (
    <NumberFieldPrimitive.Input
      data-slot="number-input-input"
      aria-invalid={context.invalid ? true : ariaInvalid}
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent px-2.5 text-left text-body tabular-nums text-foreground outline-none",
        "placeholder:text-muted-foreground",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function NumberInputIncrement({
  className,
  children,
  "aria-label": ariaLabel = "Increase",
  ...props
}: NumberFieldPrimitive.Increment.Props) {
  return (
    <NumberFieldPrimitive.Increment
      data-slot="number-input-increment"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex h-full w-8 shrink-0 items-center justify-center border-l border-border bg-transparent text-icon transition-colors outline-none",
        "hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground",
        "disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children ?? <PlusIcon aria-hidden="true" />}
    </NumberFieldPrimitive.Increment>
  )
}

function NumberInputDecrement({
  className,
  children,
  "aria-label": ariaLabel = "Decrease",
  ...props
}: NumberFieldPrimitive.Decrement.Props) {
  return (
    <NumberFieldPrimitive.Decrement
      data-slot="number-input-decrement"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex h-full w-8 shrink-0 items-center justify-center border-r border-border bg-transparent text-icon transition-colors outline-none",
        "hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground",
        "disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children ?? <MinusIcon aria-hidden="true" />}
    </NumberFieldPrimitive.Decrement>
  )
}

function NumberInputScrubArea({
  className,
  ...props
}: NumberFieldPrimitive.ScrubArea.Props) {
  return (
    <NumberFieldPrimitive.ScrubArea
      data-slot="number-input-scrub-area"
      className={cn("w-fit cursor-ew-resize text-label select-none", className)}
      {...props}
    />
  )
}

function NumberInputScrubAreaCursor({
  className,
  ...props
}: NumberFieldPrimitive.ScrubAreaCursor.Props) {
  return (
    <NumberFieldPrimitive.ScrubAreaCursor
      data-slot="number-input-scrub-area-cursor"
      className={cn("drop-shadow-weak", className)}
      {...props}
    />
  )
}

export {
  NumberInput,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputInput,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
}
