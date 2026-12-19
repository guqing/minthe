"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDown, ChevronUp } from "lucide-react"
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

export type SelectSize = "base" | "small"
export type SelectSurface = 1 | 2

type SelectContextValue = { multiple: boolean }
const SelectContext = React.createContext<SelectContextValue>({
  multiple: false,
})
const SelectFieldContext = React.createContext(false)

function Select<Value, Multiple extends boolean | undefined = false>({
  multiple,
  children,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple>) {
  return (
    <SelectPrimitive.Root
      data-slot="select"
      multiple={multiple}
      {...props}
    >
      <SelectContext.Provider value={{ multiple: Boolean(multiple) }}>
        {children}
      </SelectContext.Provider>
    </SelectPrimitive.Root>
  )
}

function SelectField({
  className,
  disabled = false,
  children,
  ...props
}: FieldPrimitive.Root.Props) {
  return (
    <SelectFieldContext.Provider value>
    <FieldPrimitive.Root
      data-slot="select-field"
      data-component-item="select-field"
      data-select-field=""
      disabled={disabled}
      render={<fieldset disabled={disabled} />}
      className={cn(fieldRootClass, className)}
      {...props}
    >
      <FieldInvalidProvider invalid={props.invalid}>
        {children}
      </FieldInvalidProvider>
    </FieldPrimitive.Root>
    </SelectFieldContext.Provider>
  )
}

function SelectHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="select-header"
      data-component-item="select-header"
      className={cn(fieldHeaderClass, className)}
      {...props}
    />
  )
}

function SelectLabel({
  className,
  ...props
}: Omit<FieldPrimitive.Label.Props, "nativeLabel">) {
  const insideField = React.useContext(SelectFieldContext)
  if (!insideField) {
    const { children, ...rest } = props
    return (
      <div
        data-slot="select-label"
        data-component-item="select-label"
        className={cn(fieldLabelClass, className)}
        {...(rest as React.ComponentProps<"div">)}
      >
        {children}
      </div>
    )
  }
  return (
    <FieldPrimitive.Label
      nativeLabel={false}
      render={<div />}
      data-slot="select-label"
      data-component-item="select-label"
      className={cn(fieldLabelClass, className)}
      {...props}
    />
  )
}

function SelectOptional({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="select-optional"
      data-component-item="select-optional"
      className={cn(fieldOptionalClass, className)}
      {...props}
    />
  )
}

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

const selectTriggerClass =
  "group/trigger relative flex w-full min-w-0 cursor-interactive touch-manipulation items-center gap-1.5 rounded-6 px-2 py-1.5 text-14-regular text-text-main-strong outline-hidden select-none [print-color-adjust:exact] data-[size=small]:py-1 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 after:pointer-events-none after:absolute after:inset-0 after:rounded-6 after:shadow-weak forced-colors:border [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-weak not-data-disabled:not-data-readonly:hover:bg-hover-base-surface-main-surface-1 data-popup-open:bg-hover-base-surface-main-surface-1 not-data-invalid:focus-visible:after:shadow-weak-focus not-data-disabled:data-invalid:focus-visible:after:shadow-weak-focus not-data-disabled:data-invalid:after:shadow-weak-destructive forced-colors:not-data-disabled:data-invalid:border-2 data-readonly:cursor-default data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50"

function SelectTrigger({
  className,
  children,
  size = "base",
  surface = 1,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: SelectSize
  surface?: SelectSurface
}) {
  const hasIcon = hasChildOfType(children, SelectIcon)
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-component-item="select-trigger"
      data-size={size}
      data-surface={surface}
      className={cn(
        selectTriggerClass,
        surface === 2 ? "bg-surface-main-surface-2" : "bg-surface-main-surface-1",
        className
      )}
      {...props}
    >
      {children}
      {hasIcon ? null : <SelectIcon />}
    </SelectPrimitive.Trigger>
  )
}

function SelectValue({
  className,
  ...props
}: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      data-component-item="select-value"
      dir="auto"
      className={cn(
        "min-w-0 flex-1 truncate px-0.5 data-placeholder:text-text-main-weak ltr:text-left rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function SelectIcon({
  className,
  children,
  ...props
}: SelectPrimitive.Icon.Props) {
  return (
    <SelectPrimitive.Icon
      data-slot="select-icon"
      data-component-item="select-icon"
      aria-hidden="true"
      className={cn(
        "ms-0.5 flex shrink-0 items-center text-icon-main-weak group-not-data-placeholder/trigger:text-icon-main-base [&>svg]:size-4",
        className
      )}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          fill="none"
          height="16"
          viewBox="0 0 16 16"
          width="16"
        >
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
      )}
    </SelectPrimitive.Icon>
  )
}

function SelectPortal(props: SelectPrimitive.Portal.Props) {
  return <SelectPrimitive.Portal data-slot="select-portal" {...props} />
}

function SelectPositioner({
  className,
  sideOffset = 6,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Positioner.Props) {
  return (
    <SelectPrimitive.Positioner
      data-slot="select-positioner"
      data-component-item="select-positioner"
      sideOffset={sideOffset}
      alignItemWithTrigger={alignItemWithTrigger}
      className={cn("z-50", className)}
      {...props}
    />
  )
}

function SelectPopup({
  className,
  ...props
}: SelectPrimitive.Popup.Props) {
  return (
    <SelectPrimitive.Popup
      data-slot="select-popup"
      data-component-item="select-popup"
      className={cn(
        "flex max-w-[min(var(--available-width),25rem)] min-w-(--anchor-width) origin-(--transform-origin) flex-col rounded-box-6 bg-surface-main-surface-2 p-0.5 shadow-base outline-hidden data-[side=none]:max-h-70 data-[side=none]:min-w-[calc(var(--anchor-width)+1.375rem)] forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&_kbd]:bg-surface-main-surface-1",
        className
      )}
      {...props}
    />
  )
}

function SelectList({
  className,
  ...props
}: SelectPrimitive.List.Props) {
  return (
    <SelectPrimitive.List
      data-slot="select-list"
      data-component-item="select-list"
      className={cn(
        "flex max-h-[max(3rem,calc(round(down,min(var(--available-height),17.25rem)-1.25rem,2rem)+1rem))] scrollbar-none flex-col overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SelectGroup({
  className,
  ...props
}: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      data-component-item="select-group"
      className={className}
      {...props}
    />
  )
}

function SelectGroupLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-group-label"
      data-component-item="select-group-label"
      className={cn(
        "p-1 text-13-regular text-text-main-weak select-none",
        className
      )}
      {...props}
    />
  )
}

const selectItemClass =
  "group/item flex cursor-interactive touch-manipulation items-center gap-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular text-text-main-base outline-hidden select-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&>svg]:mt-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:self-start [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight]"

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  const hasText = hasChildOfType(children, SelectItemText)
  const hasIndicator = hasChildOfType(children, SelectItemIndicator)
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      data-component-item="select-item"
      className={cn(selectItemClass, className)}
      {...props}
    >
      {hasIndicator ? null : <SelectItemIndicator />}
      {hasText ? (
        children
      ) : (
        <SelectItemText>{children}</SelectItemText>
      )}
      <span
        aria-hidden="true"
        className="-ms-2 w-6.5 min-w-0 shrink-1000 [:where([class~='group/item']):has([data-item-end])_&]:hidden"
      />
    </SelectPrimitive.Item>
  )
}

function CheckIconSvg() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="14"
      viewBox="0 0 13 14"
      width="13"
    >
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

function SelectItemIndicator({
  className,
  children,
  keepMounted = true,
  ...props
}: SelectPrimitive.ItemIndicator.Props) {
  const { multiple } = React.useContext(SelectContext)
  if (multiple) {
    return (
      <span
        aria-hidden="true"
        data-component-item="select-item-indicator"
        style={{ position: "relative", left: 0, top: "0.5px" }}
        className={cn(
          "me-px mt-[calc((1lh-0.9375rem)/2)] flex size-3.75 shrink-0 items-center justify-center self-start rounded-check bg-surface-main-surface-1 p-px text-icon-main-base shadow-weak transition-colors duration-150 ease-out [print-color-adjust:exact] motion-reduce:transition-none forced-colors:border group-data-highlighted/item:bg-hover-base-strong-surface-main-surface-1 group-data-selected/item:bg-surface-brand-base group-data-selected/item:text-text-main-on-brand group-data-selected/item:shadow-weak-brand group-data-selected/item:forced-colors:bg-[Highlight] group-data-selected/item:forced-colors:text-[HighlightText] group-data-selected/item:group-data-highlighted/item:bg-[color-mix(in_srgb,var(--surface-hover-inverse)_32%,var(--surface-brand-base))] group-data-selected/item:group-data-highlighted/item:forced-colors:bg-[Highlight]",
          className
        )}
      >
        <SelectPrimitive.ItemIndicator keepMounted={false} {...props}>
          {children ?? <CheckIconSvg />}
        </SelectPrimitive.ItemIndicator>
      </span>
    )
  }
  return (
    <span
      aria-hidden="true"
      data-component-item="select-item-indicator"
      className={cn(
        "flex h-lh w-4 shrink-0 items-center justify-center self-start text-icon-main-base",
        className
      )}
    >
      <SelectPrimitive.ItemIndicator
        keepMounted={false}
        {...props}
      >
        {children ?? <CheckIconSvg />}
      </SelectPrimitive.ItemIndicator>
    </span>
  )
}

function SelectItemText({
  className,
  ...props
}: SelectPrimitive.ItemText.Props) {
  return (
    <SelectPrimitive.ItemText
      data-slot="select-item-text"
      data-component-item="select-item-text"
      dir="auto"
      className={cn(
        "min-w-0 flex-auto truncate ltr:-ml-0.5 ltr:pl-0.5 ltr:text-left rtl:-mr-0.5 rtl:pr-0.5 rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function SelectItemEnd({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="select-item-end"
      data-component-item="select-item-end"
      data-item-end=""
      className={cn(
        "ms-auto flex h-lh shrink-0 items-center gap-1.5 self-start ps-1.5 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-weak",
        className
      )}
      {...props}
    />
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      data-component-item="select-separator"
      className={cn(
        "py-1 text-stroke-main-strong [input+&]:py-0",
        className
      )}
      {...props}
    >
      <div
        data-component-item="select-separator-line"
        className="h-px origin-top scale-y-50 bg-[repeating-linear-gradient(to_right,currentColor_0_4px,transparent_4px_8px)] bg-size-[calc(round(down,100%-4px,8px)+4px)_100%] bg-center bg-no-repeat forced-colors:h-0 forced-colors:scale-y-100 forced-colors:border-t forced-colors:border-dashed forced-colors:bg-none"
      />
    </SelectPrimitive.Separator>
  )
}

function SelectScrollUpArrow({
  className,
  children,
  ...props
}: SelectPrimitive.ScrollUpArrow.Props) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-arrow"
      data-component-item="select-scroll-up-arrow"
      className={cn(
        "sticky top-0 z-10 flex h-6 w-full cursor-default items-center justify-center bg-surface-main-surface-2 text-icon-main-weak",
        className
      )}
      {...props}
    >
      {children ?? <ChevronUp className="size-4" aria-hidden="true" />}
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownArrow({
  className,
  children,
  ...props
}: SelectPrimitive.ScrollDownArrow.Props) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-arrow"
      data-component-item="select-scroll-down-arrow"
      className={cn(
        "sticky bottom-0 z-10 flex h-6 w-full cursor-default items-center justify-center bg-surface-main-surface-2 text-icon-main-weak",
        className
      )}
      {...props}
    >
      {children ?? <ChevronDown className="size-4" aria-hidden="true" />}
    </SelectPrimitive.ScrollDownArrow>
  )
}

function SelectDescription({
  className,
  icon = <SquareInfo />,
  children,
  ...props
}: React.ComponentProps<"p"> & { icon?: React.ReactNode }) {
  return (
    <FieldDescriptionPart
      part="select"
      icon={icon}
      className={className}
      {...props}
    >
      {children}
    </FieldDescriptionPart>
  )
}

function SelectError({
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
      part="select"
      icon={icon}
      match={match}
      className={className}
      {...props}
    >
      {children}
    </FieldErrorPart>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "side" | "sideOffset" | "align" | "alignOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPortal>
      <SelectPositioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
      >
        <SelectPopup className={className} {...props}>
          <SelectScrollUpArrow />
          <SelectList>{children}</SelectList>
          <SelectScrollDownArrow />
        </SelectPopup>
      </SelectPositioner>
    </SelectPortal>
  )
}

const SelectNamespace = Object.assign(Select, {
  Root: Select,
  Description: SelectDescription,
  Error: SelectError,
  Field: SelectField,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Header: SelectHeader,
  Icon: SelectIcon,
  Item: SelectItem,
  ItemEnd: SelectItemEnd,
  ItemIndicator: SelectItemIndicator,
  ItemText: SelectItemText,
  Label: SelectLabel,
  List: SelectList,
  Optional: SelectOptional,
  Popup: SelectPopup,
  Portal: SelectPortal,
  Positioner: SelectPositioner,
  Separator: SelectSeparator,
  Trigger: SelectTrigger,
  Value: SelectValue,
})

export {
  SelectNamespace as Select,
  SelectContent,
  SelectDescription,
  SelectError,
  SelectField,
  SelectGroup,
  SelectGroupLabel,
  SelectHeader,
  SelectIcon,
  SelectItem,
  SelectItemEnd,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectOptional,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectScrollDownArrow,
  SelectScrollUpArrow,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
