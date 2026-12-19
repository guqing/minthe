"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { cn } from "@/lib/cn"
import {
  FieldDescriptionPart,
  FieldErrorPart,
  FieldInvalidProvider,
  SquareInfo,
  fieldHeaderClass,
  fieldLabelClass,
  fieldOptionalClass,
  fieldRootClass,
} from "@/lib/field-parts"

export type ComboboxSize = "base" | "small"
export type ComboboxSurface = 1 | 2

type ComboboxContextValue = { multiple: boolean }
const ComboboxContext = React.createContext<ComboboxContextValue>({
  multiple: false,
})

function hasChildOfType(
  children: React.ReactNode,
  type: React.ComponentType<any>
): boolean {
  let found = false
  React.Children.forEach(children, (child) => {
    if (found || !React.isValidElement(child)) return
    if (child.type === type) {
      found = true
      return
    }
    const props = child.props as { children?: React.ReactNode }
    if (props.children && hasChildOfType(props.children, type)) {
      found = true
    }
  })
  return found
}

function Combobox<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
>({
  multiple,
  children,
  ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple, Item>) {
  return (
    <ComboboxPrimitive.Root
      data-slot="combobox"
      multiple={multiple}
      {...props}
    >
      <ComboboxContext.Provider value={{ multiple: Boolean(multiple) }}>
        {children}
      </ComboboxContext.Provider>
    </ComboboxPrimitive.Root>
  )
}

function ComboboxField({
  className,
  disabled = false,
  children,
  ...props
}: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="combobox-field"
      data-component-item="combobox-field"
      data-combobox-field=""
      disabled={disabled}
      render={<fieldset disabled={disabled} />}
      className={cn(fieldRootClass, className)}
      {...props}
    >
      <FieldInvalidProvider invalid={props.invalid}>
        {children}
      </FieldInvalidProvider>
    </FieldPrimitive.Root>
  )
}

function ComboboxHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="combobox-header"
      data-component-item="combobox-header"
      className={cn(fieldHeaderClass, className)}
      {...props}
    />
  )
}

function ComboboxLabel({
  className,
  ...props
}: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="combobox-label"
      data-component-item="combobox-label"
      className={cn(fieldLabelClass, className)}
      {...props}
    />
  )
}

function ComboboxOptional({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="combobox-optional"
      data-component-item="combobox-optional"
      className={cn(fieldOptionalClass, className)}
      {...props}
    />
  )
}

function ComboboxInputGroup({
  className,
  size = "base",
  surface = 1,
  ...props
}: ComboboxPrimitive.InputGroup.Props & {
  size?: ComboboxSize
  surface?: ComboboxSurface
}) {
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      data-component-item="combobox-input-group"
      data-size={size}
      data-surface={surface}
      className={cn(
        "group/input relative flex w-full min-w-0 cursor-text items-center rounded-box-6 [print-color-adjust:exact] forced-colors:border forced-colors:data-disabled:border-[GrayText] after:pointer-events-none after:absolute after:inset-0 after:rounded-box-6 after:shadow-weak not-data-disabled:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-1 not-data-invalid:focus-within:after:shadow-weak-focus not-data-disabled:data-invalid:after:shadow-weak-destructive forced-colors:not-data-disabled:data-invalid:border-2 data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 has-data-combobox-chips:flex-wrap has-data-combobox-chips:py-1 has-data-combobox-chips:ps-1",
        surface === 2
          ? "bg-surface-main-surface-2 not-data-disabled:hover:bg-hover-base-surface-main-surface-2"
          : "bg-surface-main-surface-1 not-data-disabled:hover:bg-hover-base-surface-main-surface-1",
        className
      )}
      {...props}
    />
  )
}

function ComboboxInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-input"
      data-component-item="combobox-input"
      className={cn(
        "min-w-0 flex-1 border-0 autofill-reset bg-transparent py-1.5 ps-2 pe-1.5 text-14-regular text-text-main-strong outline-hidden placeholder:text-text-main-weak not-in-data-combobox-popup:autofill:bg-clip-text focus:ring-0 in-data-[size=small]:py-1 not-in-data-combobox-popup:data-com-onepassword-filled:bg-clip-text data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 in-data-combobox-chips:h-6 in-data-combobox-chips:min-w-16 in-data-combobox-chips:py-0 in-data-combobox-chips:ps-1 in-data-[size=small]:in-data-combobox-chips:h-5 in-data-combobox-popup:mx-0.5 in-data-combobox-popup:mt-0.5 in-data-combobox-popup:h-8 in-data-combobox-popup:flex-none in-data-combobox-popup:rounded-[calc(var(--corner-box-6)-4px)] in-data-combobox-popup:bg-surface-main-surface-1 in-data-combobox-popup:px-2 in-data-combobox-popup:shadow-weak in-data-combobox-popup:focus-visible:shadow-weak-focus in-data-combobox-popup:forced-colors:border",
        className
      )}
      {...props}
    />
  )
}

function DoubleChevron() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 16 16" width="16">
      <path
        d="M5.333 6 8 3.333 10.667 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M5.333 10 8 12.667 10.667 10"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 16 16" width="16">
      <path
        d="M4.16669 4.16663L11.8334 11.8333M11.8334 4.16663L4.16669 11.8333"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

const comboboxTriggerIconClass =
  "cursor-interactive touch-manipulation outline-hidden select-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 relative me-0.5 flex size-6 shrink-0 items-center justify-center self-center rounded-4 text-icon-main-weak in-data-[size=base]:me-0.75 in-data-[size=base]:size-6.5 in-data-[size=base]:rounded-3 in-[[data-size=base]:has(>[data-combobox-chips])]:-my-px in-[[data-size=small]:has(>[data-combobox-chips])]:-my-0.5 in-[[data-size]:has(>[data-combobox-chips])]:self-start [&:not(:where([data-size]:has(>[data-combobox-chips])_&))]:-my-1 [&>svg]:size-4 before:pointer-events-none before:absolute before:inset-0 before:rounded-4 focus-visible:before:shadow-focus-ring not-data-disabled:hover:bg-surface-hover-base not-data-disabled:hover:text-icon-main-base data-popup-open:text-icon-main-base data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50"

function ComboboxTrigger({
  className,
  children,
  variant = "icon",
  size = "base",
  surface = 1,
  ...props
}: ComboboxPrimitive.Trigger.Props & {
  variant?: "icon" | "field"
  size?: ComboboxSize
  surface?: ComboboxSurface
}) {
  if (variant === "field") {
    return (
      <ComboboxPrimitive.Trigger
        data-slot="combobox-trigger"
        data-component-item="combobox-trigger"
        data-size={size}
        data-surface={surface}
        className={cn(
          "group/trigger relative flex w-full min-w-0 cursor-interactive touch-manipulation items-center gap-1.5 rounded-6 px-2 py-1.5 text-14-regular text-text-main-strong outline-hidden select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-6 after:shadow-weak data-[size=small]:py-1 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-weak not-data-disabled:hover:bg-hover-base-surface-main-surface-1",
          surface === 2 ? "bg-surface-main-surface-2" : "bg-surface-main-surface-1",
          className
        )}
        {...props}
      >
        {children ?? <DoubleChevron />}
      </ComboboxPrimitive.Trigger>
    )
  }
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      data-component-item="combobox-trigger"
      className={cn(comboboxTriggerIconClass, className)}
      {...props}
    >
      {children ?? <DoubleChevron />}
    </ComboboxPrimitive.Trigger>
  )
}

const comboboxActionClass =
  "relative flex size-6 shrink-0 cursor-interactive touch-manipulation items-center justify-center self-center rounded-4 text-icon-main-weak outline-hidden select-none in-data-[size=base]:size-6.5 in-data-[size=base]:rounded-3 in-[[data-size=base]:has(>[data-combobox-chips])]:-my-px in-[[data-size=small]:has(>[data-combobox-chips])]:-my-0.5 in-[[data-size]:has(>[data-combobox-chips])]:self-start forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&:not(:where([data-size]:has(>[data-combobox-chips])_&))]:-my-1 [&>svg]:size-4 before:pointer-events-none before:absolute before:inset-0 before:rounded-4 focus-visible:before:shadow-focus-ring not-data-disabled:hover:bg-surface-hover-base not-data-disabled:hover:text-icon-main-base data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50"

function ComboboxClear({
  className,
  children,
  "aria-label": ariaLabel = "Clear",
  ...props
}: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      data-component-item="combobox-clear"
      aria-label={ariaLabel}
      className={cn(comboboxActionClass, className)}
      {...props}
    >
      {children ?? <CrossIcon />}
    </ComboboxPrimitive.Clear>
  )
}

function ComboboxChips({
  className,
  ...props
}: ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      data-component-item="combobox-chips"
      className={cn("flex min-w-0 flex-1 flex-wrap items-center gap-1", className)}
      {...props}
    />
  )
}

const comboboxChipClass =
  "relative isolate inline-flex w-fit items-stretch align-middle after:pointer-events-none after:absolute after:inset-0 after:rounded-6 has-[>:is([data-variant=primary],[data-variant=secondary],[data-variant=destructive])]:after:shadow-weak has-[>[data-variant=brand]]:after:shadow-weak-brand [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])]:relative [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):focus-visible]:z-1 [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:focus-visible)]:shadow-none [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:rounded-s-none [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-last-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:rounded-e-none [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:pointer-events-none [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:absolute [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:inset-y-(--hairline) [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:start-0 [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:w-(--hairline) [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:bg-stroke-main-base group/chip h-6 max-w-full min-w-0 cursor-default rounded-2 outline-hidden select-none [print-color-adjust:exact] in-data-[size=small]:h-5 forced-colors:border forced-colors:outline-0 forced-colors:outline-solid focus:shadow-focus-ring data-highlighted:shadow-focus-ring forced-colors:focus:outline-2 forced-colors:data-highlighted:outline-2 data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50"

function ComboboxChip({
  className,
  ...props
}: ComboboxPrimitive.Chip.Props) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      data-component-item="combobox-chip"
      className={cn(comboboxChipClass, className)}
      {...props}
    />
  )
}

function ComboboxChipLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="combobox-chip-label"
      data-component-item="combobox-chip-label"
      className={cn(
        "flex min-w-0 items-center gap-1 bg-surface-special-gray px-1.5 text-13-bold text-text-special-gray [print-color-adjust:exact] [&>span]:min-w-0 [&>span]:truncate [&>span]:px-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-special-gray",
        className
      )}
      {...props}
    />
  )
}

function ComboboxChipRemove({
  className,
  children,
  ...props
}: ComboboxPrimitive.ChipRemove.Props) {
  return (
    <ComboboxPrimitive.ChipRemove
      data-slot="combobox-chip-remove"
      data-component-item="combobox-chip-remove"
      className={cn(
        "flex w-6 shrink-0 cursor-interactive touch-manipulation items-center justify-center self-stretch bg-surface-special-gray text-icon-special-gray outline-hidden [print-color-adjust:exact] in-data-[size=small]:w-5 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&>svg]:size-3.5 not-data-disabled:hover:bg-hover-base-surface-special-gray not-data-disabled:hover:text-text-main-strong focus-visible:shadow-focus-ring data-disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {children ?? <CrossIcon />}
    </ComboboxPrimitive.ChipRemove>
  )
}

function ComboboxValue({
  className,
  ...props
}: ComboboxPrimitive.Value.Props & { className?: string }) {
  return (
    <span
      data-slot="combobox-value"
      data-component-item="combobox-value"
      className={cn(
        "min-w-0 flex-1 truncate px-0.5 text-start group-data-placeholder/trigger:text-text-main-weak in-data-combobox-chips:contents",
        className
      )}
    >
      <ComboboxPrimitive.Value {...props} />
    </span>
  )
}

function ComboboxPortal(props: ComboboxPrimitive.Portal.Props) {
  return <ComboboxPrimitive.Portal data-slot="combobox-portal" {...props} />
}

function ComboboxPositioner({
  className,
  sideOffset = 6,
  align = "start",
  ...props
}: ComboboxPrimitive.Positioner.Props) {
  return (
    <ComboboxPrimitive.Positioner
      data-slot="combobox-positioner"
      data-component-item="combobox-positioner"
      sideOffset={sideOffset}
      align={align}
      className={cn(
        "z-50 outline-hidden print:hidden forced-colors:outline-0",
        className
      )}
      {...props}
    />
  )
}

function ComboboxPopup({
  className,
  ...props
}: ComboboxPrimitive.Popup.Props) {
  return (
    <ComboboxPrimitive.Popup
      data-slot="combobox-popup"
      data-component-item="combobox-popup"
      data-combobox-popup=""
      className={cn(
        "flex max-h-[min(var(--available-height),17.5rem)] w-(--anchor-width) max-w-(--available-width) min-w-40 origin-(--transform-origin) flex-col rounded-box-6 bg-surface-main-surface-2 p-0.5 shadow-base outline-hidden forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&_kbd]:bg-surface-main-surface-1 has-[>input]:gap-0.5",
        className
      )}
      {...props}
    />
  )
}

function ComboboxBackdrop({
  className,
  ...props
}: ComboboxPrimitive.Backdrop.Props) {
  return (
    <ComboboxPrimitive.Backdrop
      data-slot="combobox-backdrop"
      data-component-item="combobox-backdrop"
      className={cn("fixed inset-0 z-50 bg-surface-elements-backdrop", className)}
      {...props}
    />
  )
}

function ComboboxList({
  className,
  ...props
}: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      data-component-item="combobox-list"
      className={cn(
        "flex min-h-0 scroll-py-0.5 scrollbar-none flex-col overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:hidden",
        className
      )}
      {...props}
    />
  )
}

function ComboboxEmpty({
  className,
  ...props
}: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      data-component-item="combobox-empty"
      className={cn(
        "text-14-regular text-text-main-base not-empty:flex not-empty:min-h-8 not-empty:items-center not-empty:px-2 not-empty:py-1.5",
        className
      )}
      {...props}
    />
  )
}

function ComboboxStatus({
  className,
  ...props
}: ComboboxPrimitive.Status.Props) {
  return (
    <ComboboxPrimitive.Status
      data-slot="combobox-status"
      data-component-item="combobox-status"
      className={cn(
        "text-14-regular text-text-main-base not-empty:flex not-empty:min-h-8 not-empty:items-center not-empty:px-2 not-empty:py-1.5",
        className
      )}
      {...props}
    />
  )
}

const comboboxItemClass =
  "group/item flex cursor-interactive touch-manipulation items-center gap-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular text-text-main-base outline-hidden select-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&>svg]:mt-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:self-start [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight]"

function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props) {
  const hasText = hasChildOfType(children, ComboboxItemText)
  const hasIndicator = hasChildOfType(children, ComboboxItemIndicator)
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      data-component-item="combobox-item"
      className={cn(comboboxItemClass, className)}
      {...props}
    >
      {hasIndicator ? null : <ComboboxItemIndicator />}
      {hasText ? children : <ComboboxItemText>{children}</ComboboxItemText>}
      <span
        aria-hidden="true"
        className="-ms-2 w-6.5 min-w-0 shrink-1000 [:where([class~='group/item']):has([data-item-end])_&]:hidden"
      />
    </ComboboxPrimitive.Item>
  )
}

function CheckIconSvg() {
  return (
    <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 13 14" width="13">
      <path
        d="M2.70831 8.09367L4.98331 10.4999L10.2916 4.08325"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function ComboboxItemIndicator({
  className,
  children,
  keepMounted = true,
  ...props
}: ComboboxPrimitive.ItemIndicator.Props) {
  const { multiple } = React.useContext(ComboboxContext)
  if (multiple) {
    return (
      <span
        aria-hidden="true"
        data-component-item="combobox-item-indicator"
        style={{ position: "relative", left: 0, top: "0.5px" }}
        className={cn(
          "me-px mt-[calc((1lh-0.9375rem)/2)] flex size-3.75 shrink-0 items-center justify-center self-start rounded-check bg-surface-main-surface-1 p-px text-icon-main-base shadow-weak transition-colors duration-150 ease-out [print-color-adjust:exact] motion-reduce:transition-none forced-colors:border group-data-highlighted/item:bg-hover-base-strong-surface-main-surface-1 group-data-selected/item:bg-surface-brand-base group-data-selected/item:text-text-main-on-brand group-data-selected/item:shadow-weak-brand group-data-selected/item:forced-colors:bg-[Highlight] group-data-selected/item:forced-colors:text-[HighlightText] group-data-selected/item:group-data-highlighted/item:bg-[color-mix(in_srgb,var(--surface-hover-inverse)_32%,var(--surface-brand-base))] group-data-selected/item:group-data-highlighted/item:forced-colors:bg-[Highlight]",
          className
        )}
      >
        <ComboboxPrimitive.ItemIndicator keepMounted={false} {...props}>
          {children ?? <CheckIconSvg />}
        </ComboboxPrimitive.ItemIndicator>
      </span>
    )
  }
  return (
    <span
      aria-hidden="true"
      data-component-item="combobox-item-indicator"
      className={cn(
        "flex h-lh w-4 shrink-0 items-center justify-center self-start text-icon-main-base",
        className
      )}
    >
      <ComboboxPrimitive.ItemIndicator keepMounted={false} {...props}>
        {children ?? <CheckIconSvg />}
      </ComboboxPrimitive.ItemIndicator>
    </span>
  )
}

function ComboboxItemText({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="combobox-item-text"
      data-component-item="combobox-item-text"
      dir="auto"
      className={cn(
        "min-w-0 flex-auto truncate ltr:-ml-0.5 ltr:pl-0.5 ltr:text-left rtl:-mr-0.5 rtl:pr-0.5 rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function ComboboxItemEnd({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="combobox-item-end"
      data-component-item="combobox-item-end"
      data-item-end=""
      className={cn(
        "ms-auto flex h-lh shrink-0 items-center gap-1.5 self-start ps-1.5 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-weak",
        className
      )}
      {...props}
    />
  )
}

function ComboboxGroup({
  className,
  ...props
}: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      data-component-item="combobox-group"
      className={className}
      {...props}
    />
  )
}

function ComboboxGroupLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-group-label"
      data-component-item="combobox-group-label"
      className={cn(
        "p-1 text-13-regular text-text-main-weak select-none",
        className
      )}
      {...props}
    />
  )
}

function ComboboxCollection(
  props: ComboboxPrimitive.Collection.Props
) {
  return <ComboboxPrimitive.Collection {...props} />
}

function ComboboxRow(props: ComboboxPrimitive.Row.Props) {
  return <ComboboxPrimitive.Row {...props} />
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      data-component-item="combobox-separator"
      className={cn("py-1 text-stroke-main-strong [input+&]:py-0", className)}
      {...props}
    >
      <div
        data-component-item="combobox-separator-line"
        className="h-px origin-top scale-y-50 bg-[repeating-linear-gradient(to_right,currentColor_0_4px,transparent_4px_8px)] bg-size-[calc(round(down,100%-4px,8px)+4px)_100%] bg-center bg-no-repeat forced-colors:h-0 forced-colors:scale-y-100 forced-colors:border-t forced-colors:border-dashed forced-colors:bg-none"
      />
    </ComboboxPrimitive.Separator>
  )
}

function ComboboxDescription({
  className,
  icon = <SquareInfo />,
  children,
  ...props
}: React.ComponentProps<"p"> & { icon?: React.ReactNode }) {
  return (
    <FieldDescriptionPart
      part="combobox"
      icon={icon}
      className={className}
      {...props}
    >
      {children}
    </FieldDescriptionPart>
  )
}

function ComboboxError({
  className,
  icon = <SquareInfo />,
  children,
  match,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  icon?: React.ReactNode
  match?: boolean | keyof ValidityState
  children?: React.ReactNode
}) {
  return (
    <FieldErrorPart
      part="combobox"
      icon={icon}
      match={match}
      className={className}
      {...props}
    >
      {children}
    </FieldErrorPart>
  )
}

function ComboboxContent({
  className,
  children,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "sideOffset" | "align" | "alignOffset"
  >) {
  return (
    <ComboboxPortal>
      <ComboboxPositioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
      >
        <ComboboxPopup className={className} {...props}>
          {children}
        </ComboboxPopup>
      </ComboboxPositioner>
    </ComboboxPortal>
  )
}

const useFilter = ComboboxPrimitive.useFilter
const useFilteredItems = ComboboxPrimitive.useFilteredItems

const ComboboxNamespace = Object.assign(Combobox, {
  Root: Combobox,
  Chip: ComboboxChip,
  ChipLabel: ComboboxChipLabel,
  ChipRemove: ComboboxChipRemove,
  Chips: ComboboxChips,
  Clear: ComboboxClear,
  Collection: ComboboxCollection,
  Description: ComboboxDescription,
  Empty: ComboboxEmpty,
  Error: ComboboxError,
  Field: ComboboxField,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Header: ComboboxHeader,
  Input: ComboboxInput,
  InputGroup: ComboboxInputGroup,
  Item: ComboboxItem,
  ItemIndicator: ComboboxItemIndicator,
  ItemText: ComboboxItemText,
  Label: ComboboxLabel,
  List: ComboboxList,
  Popup: ComboboxPopup,
  Portal: ComboboxPortal,
  Positioner: ComboboxPositioner,
  Separator: ComboboxSeparator,
  Trigger: ComboboxTrigger,
  Value: ComboboxValue,
})

export {
  ComboboxNamespace as Combobox,
  ComboboxBackdrop,
  ComboboxChip,
  ComboboxChipLabel,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxClear,
  ComboboxCollection,
  ComboboxContent,
  ComboboxDescription,
  ComboboxEmpty,
  ComboboxError,
  ComboboxField,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxHeader,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemEnd,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxOptional,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxRow,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
  useFilter,
  useFilteredItems,
}
