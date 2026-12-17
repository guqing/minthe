"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "@/lib/cn"

export type MenuItemVariant = "default" | "destructive"

const MenuNestedContext = React.createContext(false)

const menuPopupClass =
  "flex max-h-[max(3.25rem,calc(round(down,var(--available-height)-1.25rem,2rem)+1.25rem))] min-w-40 scrollbar-none flex-col overflow-y-auto overscroll-contain rounded-box-6 bg-surface-main-surface-2 p-0.5 shadow-base outline-hidden forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&_kbd]:bg-surface-main-surface-1 [&::-webkit-scrollbar]:hidden data-nested:-mt-0.5 data-nested:data-[side=inline-end]:translate-x-0.5 data-nested:data-[side=inline-start]:-translate-x-0.5 rtl:data-nested:data-[side=inline-end]:-translate-x-0.5 rtl:data-nested:data-[side=inline-start]:translate-x-0.5 max-sm:max-h-[calc(100dvh-2rem)] max-sm:w-full max-sm:max-w-none max-sm:rounded-t-box-10 max-sm:rounded-b-none max-sm:p-1.5 max-sm:pb-[max(0.375rem,env(safe-area-inset-bottom))] max-sm:shadow-stronger max-sm:transition-transform max-sm:duration-450 max-sm:ease-[cubic-bezier(0.32,0.72,0,1)] max-sm:data-ending-style:translate-y-full max-sm:data-starting-style:translate-y-full max-sm:motion-reduce:transition-none max-sm:data-nested:mt-0 max-sm:data-nested:translate-x-0"

const menuItemBase =
  "group/item flex cursor-interactive touch-manipulation gap-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular wrap-anywhere outline-hidden select-none max-sm:px-2 max-sm:py-2.5 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 items-start *:empty:my-[calc((1lh-1rem)/2)] *:data-[component-item=avatar]:my-[calc((1lh-1rem)/2)] [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0"

const menuItemVariantClass: Record<MenuItemVariant, string> = {
  default:
    "text-text-main-base not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:bg-surface-hover-base not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:text-text-main-strong not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:[&>svg]:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight] forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:-outline-offset-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-[Highlight]",
  destructive:
    "text-text-alert-destructive not-data-disabled:data-highlighted:bg-surface-alert-destructive [&>svg]:text-icon-alert-destructive not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:bg-surface-alert-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight] forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:-outline-offset-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-[Highlight]",
}

const menuCheckboxItemClass =
  "[&:has(>[data-component-item=menu-checkbox-item-indicator]:not([data-auto-indicator]))>[data-auto-indicator]]:hidden [&:has(>[data-component-item=menu-checkbox-item-switch])>[data-auto-indicator]]:hidden group/item flex cursor-interactive touch-manipulation gap-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular wrap-anywhere text-text-main-base outline-hidden select-none max-sm:px-2 max-sm:py-2.5 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 items-start *:empty:my-[calc((1lh-1rem)/2)] *:data-[component-item=avatar]:my-[calc((1lh-1rem)/2)] [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight]"

const menuRadioItemClass =
  "[&:has(>[data-radio-indicator]:not([data-auto-indicator]))>[data-auto-indicator]]:hidden group/item flex cursor-interactive touch-manipulation gap-x-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular wrap-anywhere text-text-main-base outline-hidden select-none max-sm:px-2 max-sm:py-2.5 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 items-start *:empty:my-[calc((1lh-1rem)/2)] *:data-[component-item=avatar]:my-[calc((1lh-1rem)/2)] [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-base [--item-end-track:minmax(0,1.625rem)] has-[>[data-item-end]]:[--item-end-track:auto] max-sm:[--item-end-track:0px] max-sm:has-[>[data-item-end]]:[--item-end-track:auto] has-data-item-description:grid has-data-item-description:grid-cols-[auto_minmax(0,1fr)_var(--item-end-track)] has-data-item-description:gap-x-0 has-data-item-description:has-[>:not([data-radio-indicator],[data-item-label],[data-item-description],[data-item-end],[data-item-spacer])]:grid-cols-[auto_auto_minmax(0,1fr)_var(--item-end-track)] has-data-item-description:has-[>:not([data-radio-indicator],[data-item-label],[data-item-description],[data-item-end],[data-item-spacer])~:not([data-radio-indicator],[data-item-label],[data-item-description],[data-item-end],[data-item-spacer])]:grid-cols-[auto_auto_auto_minmax(0,1fr)_var(--item-end-track)] *:data-item-end:col-[-2/-1] *:data-item-end:row-start-1 [&:has([data-item-description])>[data-item-end]]:ps-3.5 [&>:not([data-radio-indicator],[data-item-label],[data-item-description],[data-item-end],[data-item-spacer]):is(:has(~[data-item-description]),[data-item-description]~*)]:me-2 not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight]"

const menuSubmenuTriggerClass =
  "flex cursor-interactive touch-manipulation gap-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular wrap-anywhere text-text-main-base outline-hidden select-none max-sm:px-2 max-sm:py-2.5 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 items-start *:empty:my-[calc((1lh-1rem)/2)] *:data-[component-item=avatar]:my-[calc((1lh-1rem)/2)] [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight] data-popup-open:bg-surface-hover-base data-popup-open:text-text-main-strong data-popup-open:[&>svg]:text-text-main-strong forced-colors:data-popup-open:outline-2 forced-colors:data-popup-open:-outline-offset-2 forced-colors:data-popup-open:outline-[Highlight] forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:-outline-offset-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-[Highlight] not-data-disabled:data-highlighted:*:data-submenu-chevron:text-icon-main-base data-popup-open:*:data-submenu-chevron:text-icon-main-base [&:has([data-item-end])>[data-submenu-chevron]]:ms-0 not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:bg-surface-hover-base not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:text-text-main-strong not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:*:data-submenu-chevron:text-icon-main-base not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:[&>svg]:text-text-main-strong"

const itemSpacerClass =
  "-ms-2 w-6.5 min-w-0 shrink-1000 max-sm:hidden [:where([class~='group/item']):has([data-item-end])_&]:hidden"

const radioSpacerClass =
  "col-[-2/-1] row-start-1 -ms-2 w-6.5 min-w-0 shrink-1000 max-sm:hidden [:where([class~='group/item']):has([data-item-description])_&]:ms-0 [:where([class~='group/item']):has([data-item-end])_&]:hidden"

function Menu({ ...props }: MenuPrimitive.Root.Props) {
  return (
    <MenuNestedContext.Provider value={false}>
      <MenuPrimitive.Root data-slot="menu" {...props} />
    </MenuNestedContext.Provider>
  )
}

function MenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />
}

function MenuPortal({ ...props }: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal data-slot="menu-portal" {...props} />
}

function MenuBackdrop({
  className,
  ...props
}: MenuPrimitive.Backdrop.Props) {
  return (
    <MenuPrimitive.Backdrop
      data-slot="menu-backdrop"
      data-component-item="menu-backdrop"
      className={cn(
        "fixed inset-0 z-50 hidden min-h-dvh bg-surface-elements-backdrop transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none max-sm:block",
        className
      )}
      {...props}
    />
  )
}

function MenuPositioner({
  className,
  side,
  align,
  sideOffset = 6,
  ...props
}: MenuPrimitive.Positioner.Props) {
  const nested = React.useContext(MenuNestedContext)
  return (
    <MenuPrimitive.Positioner
      data-slot="menu-positioner"
      data-component-item="menu-positioner"
      side={side ?? (nested ? "inline-end" : "bottom")}
      align={align ?? (nested ? "start" : "center")}
      sideOffset={sideOffset}
      className={cn(
        "z-50 max-sm:fixed! max-sm:inset-x-0! max-sm:top-auto! max-sm:bottom-0! max-sm:transform-none!",
        className
      )}
      {...props}
    />
  )
}

function MenuPopup({
  className,
  ...props
}: MenuPrimitive.Popup.Props) {
  return (
    <MenuPrimitive.Popup
      data-slot="menu-popup"
      data-component-item="menu-popup"
      className={cn(menuPopupClass, className)}
      {...props}
    />
  )
}

function MenuGroup({ className, ...props }: MenuPrimitive.Group.Props) {
  return (
    <MenuPrimitive.Group
      data-slot="menu-group"
      data-component-item="menu-group"
      className={className}
      {...props}
    />
  )
}

function MenuGroupLabel({
  className,
  ...props
}: MenuPrimitive.GroupLabel.Props) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-group-label"
      data-component-item="menu-group-label"
      className={cn(
        "flex items-center gap-1.5 px-1.5 py-1 text-13-bold text-text-main-weak",
        className
      )}
      {...props}
    />
  )
}

const MenuLabel = MenuGroupLabel

export interface MenuItemProps extends MenuPrimitive.Item.Props {
  variant?: MenuItemVariant
}

function MenuItem({
  className,
  variant = "default",
  closeOnClick = true,
  children,
  ...props
}: MenuItemProps) {
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      data-component-item="menu-item"
      data-variant={variant}
      closeOnClick={closeOnClick}
      className={cn(
        menuItemBase,
        menuItemVariantClass[variant],
        className
      )}
      {...props}
    >
      {children}
      <span aria-hidden="true" className={itemSpacerClass} />
    </MenuPrimitive.Item>
  )
}

export interface MenuLinkItemProps extends MenuPrimitive.LinkItem.Props {
  variant?: MenuItemVariant
}

function MenuLinkItem({
  className,
  variant = "default",
  closeOnClick = true,
  children,
  ...props
}: MenuLinkItemProps) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="menu-link-item"
      data-component-item="menu-link-item"
      data-variant={variant}
      closeOnClick={closeOnClick}
      className={cn(
        menuItemBase,
        menuItemVariantClass[variant],
        className
      )}
      {...props}
    >
      {children}
      <span aria-hidden="true" className={itemSpacerClass} />
    </MenuPrimitive.LinkItem>
  )
}

function MenuItemShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="menu-item-shortcut"
      data-component-item="menu-item-shortcut"
      data-item-end=""
      className={cn(
        "pointer-events-none ms-auto flex h-lh shrink-0 items-center ps-1.5 touch:hidden",
        className
      )}
      {...props}
    />
  )
}

function MenuItemDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="menu-item-description"
      data-component-item="menu-item-description"
      data-item-description=""
      className={cn(
        "col-[-3/-2] row-start-2 text-14-regular text-text-main-weak",
        className
      )}
      {...props}
    />
  )
}

function MenuItemLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menu-item-label"
      data-component-item="menu-item-label"
      data-item-label=""
      className={cn("min-w-0", className)}
      {...props}
    />
  )
}

function MenuItemEnd({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menu-item-end"
      data-component-item="menu-item-end"
      data-item-end=""
      className={cn(
        "ms-auto flex h-lh shrink-0 items-center gap-1.5 ps-1.5 [&>svg]:size-4 [&>svg]:text-icon-main-weak",
        className
      )}
      {...props}
    />
  )
}

export interface MenuCheckboxItemProps
  extends MenuPrimitive.CheckboxItem.Props {}

function MenuCheckboxItem({
  className,
  closeOnClick = false,
  children,
  ...props
}: MenuCheckboxItemProps) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-checkbox-item"
      data-component-item="menu-checkbox-item"
      closeOnClick={closeOnClick}
      className={cn(menuCheckboxItemClass, className)}
      {...props}
    >
      {children}
      <MenuCheckboxItemIndicator data-auto-indicator="" />
      <span aria-hidden="true" className={itemSpacerClass} />
    </MenuPrimitive.CheckboxItem>
  )
}

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height="14"
    viewBox="0 0 13 14"
    width="13"
    className={className}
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

export interface MenuCheckboxItemIndicatorProps
  extends MenuPrimitive.CheckboxItemIndicator.Props {
  side?: "start" | "end"
}

function MenuCheckboxItemIndicator({
  className,
  side = "start",
  keepMounted = true,
  children,
  ...props
}: MenuCheckboxItemIndicatorProps) {
  return (
    <MenuPrimitive.CheckboxItemIndicator
      aria-hidden="true"
      data-slot="menu-checkbox-item-indicator"
      data-component-item="menu-checkbox-item-indicator"
      data-item-end={side === "end" ? "" : undefined}
      keepMounted={keepMounted}
      className={cn(
        side === "end"
          ? "flex h-lh shrink-0 items-center ms-auto ps-1.5"
          : "flex h-lh w-4 shrink-0 items-center justify-center",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-component-item="menu-checkbox-item-indicator-box"
        className="flex size-3.75 items-center justify-center rounded-check bg-surface-main-surface-1 p-px text-text-main-on-brand shadow-weak transition-colors duration-150 ease-out in-data-checked:bg-surface-brand-base in-data-checked:shadow-weak-brand motion-reduce:transition-none forced-colors:border forced-colors:in-data-checked:bg-[Highlight] forced-colors:in-data-checked:text-[HighlightText] [&>svg]:hidden in-data-checked:[&>svg]:block"
        style={{ position: "relative", left: 0, top: 0.5 }}
      >
        {children ?? <CheckIcon />}
      </span>
    </MenuPrimitive.CheckboxItemIndicator>
  )
}

export interface MenuCheckboxItemSwitchProps
  extends Omit<MenuPrimitive.CheckboxItemIndicator.Props, "children"> {}

function MenuCheckboxItemSwitch({
  className,
  keepMounted = true,
  ...props
}: MenuCheckboxItemSwitchProps) {
  return (
    <MenuPrimitive.CheckboxItemIndicator
      aria-hidden="true"
      data-slot="menu-checkbox-item-switch"
      data-component-item="menu-checkbox-item-switch"
      data-item-end=""
      keepMounted={keepMounted}
      className={cn(
        "ms-auto flex h-lh shrink-0 items-start ps-1.5",
        className
      )}
      {...props}
    >
      <span
        data-component-item="menu-checkbox-item-switch-track"
        className="mt-[round(calc((1lh-0.9375rem)/2),var(--dp,0.015625px))] flex h-[round(0.9375rem,var(--dp,0.015625px))] w-[round(1.75rem,var(--dp,0.015625px))] shrink-0 items-start rounded-3 bg-surface-main-surface-sunken-1 p-(--switch-inset) shadow-[var(--shadow-part-border-inverse),var(--shadow-part-layer-1)] transition-colors duration-150 ease-out [--switch-inset:round(up,calc(1px-0.01px),var(--dp,0.015625px))] [--switch-thumb-max:0.8125rem] in-data-checked:bg-surface-brand-base motion-reduce:transition-none forced-colors:border forced-colors:p-0 forced-colors:in-data-checked:bg-[Highlight]"
      >
        <span
          data-component-item="menu-checkbox-item-switch-thumb"
          className="h-full w-(--switch-thumb-w) rounded-2 bg-text-main-on-color shadow-weak transition-[margin-inline-start,background-color] duration-150 ease-out [--switch-thumb-w:round(clamp(0.75rem,calc(var(--corner-2)*2+4px),var(--switch-thumb-max,1rem)),var(--dp,0.015625px))] in-data-checked:ms-[calc(100%-var(--switch-thumb-w))] in-data-checked:bg-text-main-on-brand in-data-checked:shadow-weak-no-inset motion-reduce:transition-none forced-colors:bg-[ButtonText] forced-colors:in-data-checked:bg-[HighlightText]"
        />
      </span>
    </MenuPrimitive.CheckboxItemIndicator>
  )
}

function MenuRadioGroup({
  className,
  ...props
}: MenuPrimitive.RadioGroup.Props) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="menu-radio-group"
      data-component-item="menu-radio-group"
      className={className}
      {...props}
    />
  )
}

export interface MenuRadioItemProps extends MenuPrimitive.RadioItem.Props {}

function MenuRadioItem({
  className,
  closeOnClick = false,
  children,
  ...props
}: MenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      data-component-item="menu-radio-item"
      closeOnClick={closeOnClick}
      className={cn(menuRadioItemClass, className)}
      {...props}
    >
      {children}
      <MenuRadioItemIndicator data-auto-indicator="" />
      <span aria-hidden="true" className={radioSpacerClass} />
    </MenuPrimitive.RadioItem>
  )
}

export interface MenuRadioItemIndicatorProps
  extends MenuPrimitive.RadioItemIndicator.Props {}

function MenuRadioItemIndicator({
  className,
  keepMounted = true,
  children,
  ...props
}: MenuRadioItemIndicatorProps) {
  return (
    <MenuPrimitive.RadioItemIndicator
      aria-hidden="true"
      data-slot="menu-radio-item-indicator"
      data-component-item="menu-radio-item-indicator"
      data-radio-indicator=""
      keepMounted={keepMounted}
      className={cn(
        "flex h-lh w-4 shrink-0 items-center justify-center text-icon-main-base group-not-data-disabled/item:group-data-highlighted/item:text-text-main-strong [:where([class~='group/item']):has([data-item-description])_&]:me-2 data-unchecked:[&>svg]:invisible",
        className
      )}
      {...props}
    >
      {children ?? <CheckIcon />}
    </MenuPrimitive.RadioItemIndicator>
  )
}

function MenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="menu-separator"
      data-component-item="menu-separator"
      className={cn("py-1 text-stroke-main-strong [input+&]:py-0", className)}
      {...props}
    >
      <div
        data-component-item="menu-separator-line"
        className="h-px origin-top scale-y-50 bg-[repeating-linear-gradient(to_right,currentColor_0_4px,transparent_4px_8px)] bg-size-[calc(round(down,100%-4px,8px)+4px)_100%] bg-center bg-no-repeat forced-colors:h-0 forced-colors:scale-y-100 forced-colors:border-t forced-colors:border-dashed forced-colors:bg-none"
      />
    </MenuPrimitive.Separator>
  )
}

function MenuSubmenu(props: MenuPrimitive.SubmenuRoot.Props) {
  return (
    <MenuNestedContext.Provider value={true}>
      <MenuPrimitive.SubmenuRoot data-slot="menu-submenu" {...props} />
    </MenuNestedContext.Provider>
  )
}

const MenuSubmenuRoot = MenuSubmenu

function MenuSubmenuTrigger({
  className,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-submenu-trigger"
      data-component-item="menu-submenu-trigger"
      className={cn(menuSubmenuTriggerClass, className)}
      {...props}
    >
      {children}
      <span
        className="ms-auto flex h-lh shrink-0 items-center text-icon-main-weak"
        data-component-item="menu-submenu-trigger-indicator"
        data-submenu-chevron=""
      >
        <svg
          aria-hidden="true"
          fill="none"
          height="16"
          viewBox="0 0 16 16"
          width="16"
          className="size-4 rtl:rotate-180"
        >
          <path
            d="M6 2.66666L10.8619 7.52857C11.1223 7.78892 11.1223 8.21103 10.8619 8.47138L6 13.3333"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      </span>
    </MenuPrimitive.SubmenuTrigger>
  )
}

// Legacy shadcn-style content wrapper kept for existing consumers.
function MenuContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "side" | "sideOffset" | "align" | "alignOffset"
  >) {
  return (
    <MenuPrimitive.Portal data-slot="menu-portal">
      <MenuPrimitive.Positioner
        data-slot="menu-positioner"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className="isolate z-50"
      >
        <MenuPrimitive.Popup
          data-slot="menu-content"
          className={cn(
            "z-50 flex max-h-(--available-height) min-w-56 origin-(--transform-origin) flex-col overflow-y-auto rounded-lg bg-popover p-1 text-body text-popover-foreground shadow-base outline-none",
            "data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}
        >
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

const MenuNamespace = Object.assign(Menu, {
  Root: Menu,
  CheckboxItem: MenuCheckboxItem,
  CheckboxItemIndicator: MenuCheckboxItemIndicator,
  CheckboxItemSwitch: MenuCheckboxItemSwitch,
  Item: MenuItem,
  ItemDescription: MenuItemDescription,
  ItemShortcut: MenuItemShortcut,
  Popup: MenuPopup,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  RadioItemIndicator: MenuRadioItemIndicator,
  Separator: MenuSeparator,
  SubmenuRoot: MenuSubmenuRoot,
  SubmenuTrigger: MenuSubmenuTrigger,
  Trigger: MenuTrigger,
})

export {
  MenuNamespace as Menu,
  MenuBackdrop,
  MenuCheckboxItem,
  MenuCheckboxItemIndicator,
  MenuCheckboxItemSwitch,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemDescription,
  MenuItemEnd,
  MenuItemLabel,
  MenuItemShortcut,
  MenuLabel,
  MenuLinkItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRadioItemIndicator,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
  MenuTrigger,
}
