"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"
import { cn } from "@/lib/cn"

type ContextMenuSubmenuContextValue = { isSubmenu: boolean }
const ContextMenuSubmenuContext =
  React.createContext<ContextMenuSubmenuContextValue>({ isSubmenu: false })

const menuItemBaseClass =
  "group/item flex cursor-interactive touch-manipulation gap-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular wrap-anywhere outline-hidden select-none max-sm:px-2 max-sm:py-2.5 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 items-start *:empty:my-[calc((1lh-1rem)/2)] *:data-[component-item=avatar]:my-[calc((1lh-1rem)/2)] [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0"

const menuItemCommonClass =
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight] forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:-outline-offset-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-[Highlight]"

const menuItemDefaultClass =
  "text-text-main-base not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:bg-surface-hover-base not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:text-text-main-strong not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:[&>svg]:text-text-main-strong"

const menuItemDestructiveClass =
  "text-text-alert-destructive not-data-disabled:data-highlighted:bg-surface-alert-destructive [&>svg]:text-icon-alert-destructive not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:bg-surface-alert-destructive"

const menuItemCheckboxCommonClass =
  "text-text-main-base *:empty:my-[calc((1lh-1rem)/2)] *:data-[component-item=avatar]:my-[calc((1lh-1rem)/2)] [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong"

const menuItemRadioClass =
  "group/item flex cursor-interactive touch-manipulation gap-x-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular wrap-anywhere text-text-main-base outline-hidden select-none max-sm:px-2 max-sm:py-2.5 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 items-start *:empty:my-[calc((1lh-1rem)/2)] *:data-[component-item=avatar]:my-[calc((1lh-1rem)/2)] [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-base [--item-end-track:minmax(0,1.625rem)] has-[>[data-item-end]]:[--item-end-track:auto] max-sm:[--item-end-track:0px] max-sm:has-[>[data-item-end]]:[--item-end-track:auto] has-data-item-description:grid has-data-item-description:grid-cols-[auto_minmax(0,1fr)_var(--item-end-track)] has-data-item-description:gap-x-0 has-data-item-description:has-[>:not([data-radio-indicator],[data-item-label],[data-item-description],[data-item-end],[data-item-spacer])]:grid-cols-[auto_auto_minmax(0,1fr)_var(--item-end-track)] has-data-item-description:has-[>:not([data-radio-indicator],[data-item-label],[data-item-description],[data-item-end],[data-item-spacer])~:not([data-radio-indicator],[data-item-label],[data-item-description],[data-item-end],[data-item-spacer])]:grid-cols-[auto_auto_auto_minmax(0,1fr)_var(--item-end-track)] *:data-item-end:col-[-2/-1] *:data-item-end:row-start-1 [&:has([data-item-description])>[data-item-end]]:ps-3.5 [&>:not([data-radio-indicator],[data-item-label],[data-item-description],[data-item-end],[data-item-spacer]):is(:has(~[data-item-description]),[data-item-description]~*)]:me-2 not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight]"

const menuPopupClass =
  "flex max-h-[max(3.25rem,calc(round(down,var(--available-height)-1.25rem,2rem)+1.25rem))] min-w-40 scrollbar-none flex-col overflow-y-auto overscroll-contain rounded-box-6 bg-surface-main-surface-2 p-0.5 shadow-base outline-hidden forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&_kbd]:bg-surface-main-surface-1 [&::-webkit-scrollbar]:hidden data-nested:-mt-0.5 data-nested:data-[side=inline-end]:translate-x-0.5 data-nested:data-[side=inline-start]:-translate-x-0.5 rtl:data-nested:data-[side=inline-end]:-translate-x-0.5 rtl:data-nested:data-[side=inline-start]:translate-x-0.5 max-sm:max-h-[calc(100dvh-2rem)] max-sm:w-full max-sm:max-w-none max-sm:rounded-t-box-10 max-sm:rounded-b-none max-sm:p-1.5 max-sm:pb-[max(0.375rem,env(safe-area-inset-bottom))] max-sm:shadow-stronger max-sm:transition-transform max-sm:duration-450 max-sm:ease-[cubic-bezier(0.32,0.72,0,1)] max-sm:data-ending-style:translate-y-full max-sm:data-starting-style:translate-y-full max-sm:motion-reduce:transition-none max-sm:data-nested:mt-0 max-sm:data-nested:translate-x-0"

const submenuTriggerExtraClass =
  "data-popup-open:bg-surface-hover-base data-popup-open:text-text-main-strong data-popup-open:[&>svg]:text-text-main-strong forced-colors:data-popup-open:outline-2 forced-colors:data-popup-open:-outline-offset-2 forced-colors:data-popup-open:outline-[Highlight] forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:-outline-offset-2 forced-colors:not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:outline-[Highlight] not-data-disabled:data-highlighted:*:data-submenu-chevron:text-icon-main-base data-popup-open:*:data-submenu-chevron:text-icon-main-base [&:has([data-item-end])>[data-submenu-chevron]]:ms-0 not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:bg-surface-hover-base not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:text-text-main-strong not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:*:data-submenu-chevron:text-icon-main-base not-data-disabled:[[data-component-item$=-popup]:not([data-item-highlighted])_&[aria-current]:not([aria-current=false])]:[&>svg]:text-text-main-strong"

function CheckSvg() {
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

function EndSpacer() {
  return (
    <span
      aria-hidden="true"
      className="-ms-2 w-6.5 min-w-0 shrink-1000 max-sm:hidden [:where([class~='group/item']):has([data-item-end])_&]:hidden"
    />
  )
}

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuTrigger({
  className,
  style,
  ...props
}: ContextMenuPrimitive.Trigger.Props) {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      data-component-item="context-menu-trigger"
      style={{ WebkitTouchCallout: "none", ...style }}
      className={cn("select-none", className)}
      {...props}
    />
  )
}

function ContextMenuPortal(props: ContextMenuPrimitive.Portal.Props) {
  return <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
}

function ContextMenuPositioner({
  className,
  side,
  align,
  sideOffset,
  alignOffset,
  ...props
}: ContextMenuPrimitive.Positioner.Props) {
  const { isSubmenu } = React.useContext(ContextMenuSubmenuContext)
  const resolvedSide = side ?? (isSubmenu ? "inline-end" : "bottom")
  const resolvedAlign = align ?? "start"
  const resolvedSideOffset =
    sideOffset ??
    ((data: { side: string }) =>
      data.side === "top" || data.side === "bottom" ? -5 : 6)
  const resolvedAlignOffset = alignOffset ?? (isSubmenu ? 0 : 2)
  return (
    <ContextMenuPrimitive.Positioner
      data-slot="context-menu-positioner"
      data-component-item="context-menu-positioner"
      side={resolvedSide}
      align={resolvedAlign}
      sideOffset={resolvedSideOffset}
      alignOffset={resolvedAlignOffset}
      className={cn("z-50", className)}
      {...props}
    />
  )
}

function ContextMenuPopup({
  className,
  ...props
}: ContextMenuPrimitive.Popup.Props) {
  return (
    <ContextMenuPrimitive.Popup
      data-slot="context-menu-popup"
      data-component-item="context-menu-popup"
      className={cn(menuPopupClass, className)}
      {...props}
    />
  )
}

function ContextMenuContent({
  className,
  children,
  ...props
}: ContextMenuPrimitive.Popup.Props) {
  return (
    <ContextMenuPortal>
      <ContextMenuPositioner>
        <ContextMenuPopup className={className} {...props}>
          {children}
        </ContextMenuPopup>
      </ContextMenuPositioner>
    </ContextMenuPortal>
  )
}

function ContextMenuGroup({
  className,
  ...props
}: ContextMenuPrimitive.Group.Props) {
  return (
    <ContextMenuPrimitive.Group
      data-slot="context-menu-group"
      data-component-item="context-menu-group"
      className={className}
      {...props}
    />
  )
}

function ContextMenuLabel({
  className,
  ...props
}: ContextMenuPrimitive.GroupLabel.Props) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-label"
      data-component-item="context-menu-group-label"
      className={cn(
        "py-1 ps-1.5 pe-1 text-13-regular text-text-main-weak select-none max-sm:px-2 max-sm:py-1.5",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuItem({
  className,
  children,
  variant = "default",
  closeOnClick = true,
  ...props
}: ContextMenuPrimitive.Item.Props & {
  variant?: "default" | "destructive"
  closeOnClick?: boolean
}) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-component-item="context-menu-item"
      closeOnClick={closeOnClick}
      className={cn(
        menuItemBaseClass,
        variant === "destructive"
          ? menuItemDestructiveClass
          : menuItemDefaultClass,
        menuItemCommonClass,
        className
      )}
      {...props}
    >
      {children}
      <EndSpacer />
    </ContextMenuPrimitive.Item>
  )
}

function ContextMenuLinkItem({
  className,
  children,
  variant = "default",
  closeOnClick = true,
  ...props
}: ContextMenuPrimitive.LinkItem.Props & {
  variant?: "default" | "destructive"
  closeOnClick?: boolean
}) {
  return (
    <ContextMenuPrimitive.LinkItem
      data-slot="context-menu-link-item"
      data-component-item="context-menu-link-item"
      closeOnClick={closeOnClick}
      className={cn(
        menuItemBaseClass,
        variant === "destructive"
          ? menuItemDestructiveClass
          : menuItemDefaultClass,
        menuItemCommonClass,
        className
      )}
      {...props}
    >
      {children}
      <EndSpacer />
    </ContextMenuPrimitive.LinkItem>
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  closeOnClick = false,
  ...props
}: ContextMenuPrimitive.CheckboxItem.Props & { closeOnClick?: boolean }) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      data-component-item="context-menu-checkbox-item"
      closeOnClick={closeOnClick}
      className={cn(
        menuItemBaseClass,
        menuItemCheckboxCommonClass,
        menuItemCommonClass,
        className
      )}
      {...props}
    >
      {children}
      <EndSpacer />
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuCheckboxItemIndicator({
  className,
  children,
  keepMounted = true,
  ...props
}: ContextMenuPrimitive.CheckboxItemIndicator.Props) {
  return (
    <ContextMenuPrimitive.CheckboxItemIndicator
      keepMounted={keepMounted}
      data-slot="context-menu-checkbox-item-indicator"
      data-component-item="context-menu-checkbox-item-indicator"
      className={cn("flex h-lh shrink-0 items-center w-4", className)}
      {...props}
    >
      {children ?? (
        <span
          data-component-item="context-menu-checkbox-item-indicator-box"
          style={{ position: "relative", left: 0, top: "0.5px" }}
          className="flex size-3.75 items-center justify-center rounded-check bg-surface-main-surface-1 p-px text-text-main-on-brand shadow-weak transition-colors duration-150 ease-out in-data-checked:bg-surface-brand-base in-data-checked:shadow-weak-brand motion-reduce:transition-none forced-colors:border forced-colors:in-data-checked:bg-[Highlight] forced-colors:in-data-checked:text-[HighlightText] [&>svg]:hidden in-data-checked:[&>svg]:block"
        >
          <CheckSvg />
        </span>
      )}
    </ContextMenuPrimitive.CheckboxItemIndicator>
  )
}

function ContextMenuCheckboxItemSwitch({
  className,
  keepMounted = true,
  ...props
}: ContextMenuPrimitive.CheckboxItemIndicator.Props) {
  return (
    <ContextMenuPrimitive.CheckboxItemIndicator
      keepMounted={keepMounted}
      data-slot="context-menu-checkbox-item-switch"
      data-component-item="context-menu-checkbox-item-switch"
      className={cn(
        "group/checkbox-switch ms-auto flex h-5 w-7 shrink-0 items-start self-center",
        className
      )}
      {...props}
    >
      <span
        data-component-item="context-menu-checkbox-item-switch-track"
        className="flex h-full w-full items-start rounded-3 bg-surface-main-surface-sunken-1 p-px shadow-[var(--shadow-part-border-inverse),var(--shadow-part-layer-1)] group-data-checked/checkbox-switch:bg-surface-brand-base"
      >
        <span
          data-component-item="context-menu-checkbox-item-switch-thumb"
          className="h-full w-3.5 rounded-2 bg-text-main-on-color shadow-weak group-data-checked/checkbox-switch:ms-[calc(100%-0.875rem)] group-data-checked/checkbox-switch:bg-text-main-on-brand"
        />
      </span>
    </ContextMenuPrimitive.CheckboxItemIndicator>
  )
}

function ContextMenuRadioGroup({
  className,
  ...props
}: ContextMenuPrimitive.RadioGroup.Props) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      data-component-item="context-menu-radio-group"
      className={className}
      {...props}
    />
  )
}

function ContextMenuRadioItem({
  className,
  children,
  closeOnClick = false,
  ...props
}: ContextMenuPrimitive.RadioItem.Props & { closeOnClick?: boolean }) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      data-component-item="context-menu-radio-item"
      closeOnClick={closeOnClick}
      className={cn(menuItemRadioClass, className)}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        data-item-spacer=""
        className="col-[-2/-1] row-start-1 -ms-2 w-6.5 min-w-0 shrink-1000 max-sm:hidden [:where([class~='group/item']):has([data-item-description])_&]:ms-0 [:where([class~='group/item']):has([data-item-end])_&]:hidden"
      />
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuRadioItemIndicator({
  className,
  children,
  keepMounted = true,
  ...props
}: ContextMenuPrimitive.RadioItemIndicator.Props) {
  return (
    <ContextMenuPrimitive.RadioItemIndicator
      keepMounted={keepMounted}
      data-slot="context-menu-radio-item-indicator"
      data-radio-indicator=""
      data-component-item="context-menu-radio-item-indicator"
      className={cn(
        "flex h-lh w-4 shrink-0 items-center justify-center text-icon-main-base group-not-data-disabled/item:group-data-highlighted/item:text-text-main-strong [:where([class~='group/item']):has([data-item-description])_&]:me-2 data-unchecked:[&>svg]:invisible",
        className
      )}
      {...props}
    >
      {children ?? <CheckSvg />}
    </ContextMenuPrimitive.RadioItemIndicator>
  )
}

function ContextMenuSeparator({
  className,
  ...props
}: ContextMenuPrimitive.Separator.Props) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      data-component-item="context-menu-separator"
      className={cn("py-1 text-stroke-main-strong [input+&]:py-0", className)}
      {...props}
    >
      <div
        data-component-item="context-menu-separator-line"
        className="h-px origin-top scale-y-50 bg-[repeating-linear-gradient(to_right,currentColor_0_4px,transparent_4px_8px)] bg-size-[calc(round(down,100%-4px,8px)+4px)_100%] bg-center bg-no-repeat forced-colors:h-0 forced-colors:scale-y-100 forced-colors:border-t forced-colors:border-dashed forced-colors:bg-none"
      />
    </ContextMenuPrimitive.Separator>
  )
}

function ContextMenuSubmenuRoot({
  ...props
}: ContextMenuPrimitive.SubmenuRoot.Props) {
  return (
    <ContextMenuSubmenuContext.Provider value={{ isSubmenu: true }}>
      <ContextMenuPrimitive.SubmenuRoot
        data-slot="context-menu-submenu"
        {...props}
      />
    </ContextMenuSubmenuContext.Provider>
  )
}

function ContextMenuSubmenuTrigger({
  className,
  children,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-submenu-trigger"
      data-component-item="context-menu-submenu-trigger"
      className={cn(
        "flex cursor-interactive touch-manipulation gap-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular wrap-anywhere text-text-main-base outline-hidden select-none max-sm:px-2 max-sm:py-2.5 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 items-start *:empty:my-[calc((1lh-1rem)/2)] *:data-[component-item=avatar]:my-[calc((1lh-1rem)/2)] [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight]",
        submenuTriggerExtraClass,
        className
      )}
      {...props}
    >
      {children}
      <span
        className="ms-auto flex h-lh shrink-0 items-center text-icon-main-weak"
        data-component-item="context-menu-submenu-trigger-indicator"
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
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuItemLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-item-label"
      data-component-item="context-menu-item-label"
      data-item-label=""
      className={cn("min-w-0", className)}
      {...props}
    />
  )
}

function ContextMenuItemDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="context-menu-item-description"
      data-component-item="context-menu-item-description"
      data-item-description=""
      className={cn(
        "col-start-2 min-w-0 text-13-regular text-text-main-weak",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuItemEnd({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-item-end"
      data-component-item="context-menu-item-end"
      data-item-end=""
      className={cn(
        "ms-auto flex h-lh shrink-0 items-center gap-1.5 self-start ps-1.5 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-weak",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuItemShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-item-shortcut"
      data-component-item="context-menu-item-shortcut"
      data-item-shortcut=""
      aria-hidden="true"
      className={cn(
        "ms-auto flex h-lh shrink-0 items-center gap-1.5 self-start [@media(pointer:coarse)]:hidden [&>kbd+kbd]:-ms-0.5",
        className
      )}
      {...props}
    />
  )
}

const ContextMenuSubmenu = ContextMenuSubmenuRoot

const ContextMenuNamespace = Object.assign(ContextMenu, {
  Root: ContextMenu,
  CheckboxItem: ContextMenuCheckboxItem,
  CheckboxItemIndicator: ContextMenuCheckboxItemIndicator,
  Group: ContextMenuGroup,
  GroupLabel: ContextMenuLabel,
  Item: ContextMenuItem,
  Popup: ContextMenuPopup,
  Portal: ContextMenuPortal,
  Positioner: ContextMenuPositioner,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  RadioItemIndicator: ContextMenuRadioItemIndicator,
  Separator: ContextMenuSeparator,
  SubmenuRoot: ContextMenuSubmenuRoot,
  SubmenuTrigger: ContextMenuSubmenuTrigger,
  Trigger: ContextMenuTrigger,
})

export {
  ContextMenuNamespace as ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuCheckboxItemIndicator,
  ContextMenuCheckboxItemSwitch,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuItemDescription,
  ContextMenuItemEnd,
  ContextMenuItemLabel,
  ContextMenuItemShortcut,
  ContextMenuLabel,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuRadioItemIndicator,
  ContextMenuSeparator,
  ContextMenuSubmenu,
  ContextMenuSubmenuRoot,
  ContextMenuSubmenuTrigger,
  ContextMenuTrigger,
}
