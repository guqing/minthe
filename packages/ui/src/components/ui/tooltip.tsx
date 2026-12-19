"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "@/lib/cn"

export type TooltipType = "label" | "description"

type TooltipContextValue = {
  type: TooltipType
  popupId: string
}

const TooltipContext = React.createContext<TooltipContextValue>({
  type: "label",
  popupId: "",
})

const tooltipPopupClass =
  "flex max-w-57.5 origin-(--transform-origin) flex-col items-start gap-0.5 rounded-box-6 bg-surface-main-surface-3 px-2 py-1 text-text-main-strong shadow-strong forced-colors:border [&_kbd]:bg-surface-main-surface-1"

const tooltipInlineTriggerClass =
  "group/trigger inline touch-manipulation text-start text-15-regular text-(--link-text,var(--text-main-strong)) [--tooltip-underline:var(--link-stroke,var(--stroke-main-strong))] in-[.folium]:tracking-[inherit] in-[.folium]:[font:inherit] hover:text-hover-inverse-link hover:[--tooltip-underline:color-mix(in_srgb,rgb(from_var(--surface-hover-inverse)_r_g_b/1)_32%,var(--link-stroke,var(--stroke-main-strong)))] cursor-interactive focus-visible:rounded-2 focus-visible:bg-surface-main-surface-0 focus-visible:box-decoration-clone focus-visible:shadow-focus-ring focus-visible:outline-hidden"

const tooltipTriggerLabelClass =
  "bg-[repeating-linear-gradient(to_right,var(--tooltip-underline)_0_4px,transparent_4px_8px)] box-decoration-slice bg-no-repeat pb-0.75 forced-colors:bg-none forced-colors:underline forced-colors:decoration-dashed forced-colors:underline-offset-4 [&_svg]:inline bg-size-[calc(round(down,100%-1.1875rem-4px,8px)+4px)_1px] bg-position-[calc(50%-0.59375rem)_100%] rtl:bg-position-[calc(50%+0.59375rem)_100%]"

const tooltipTriggerIconClass =
  "inline text-(--link-icon,var(--icon-main-weaker)) [&_svg]:inline [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:align-[-0.1875rem] ms-0.75 group-hover/trigger:text-hover-inverse-link-icon"

function splitTrailingCharacter(children: React.ReactNode): {
  rest: React.ReactNode
  last: string | null
} {
  if (typeof children !== "string" || children.length === 0) {
    return { rest: children, last: null }
  }
  const chars = Array.from(children)
  return {
    rest: chars.slice(0, -1).join(""),
    last: chars[chars.length - 1] ?? null,
  }
}

function InfoGlyph({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
      className={className}
      {...props}
    >
      <path
        clipRule="evenodd"
        d="M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4721 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

function TooltipProvider({
  delay,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

export interface TooltipProps extends TooltipPrimitive.Root.Props {
  type?: TooltipType
}

function Tooltip({ type = "label", ...props }: TooltipProps) {
  const popupId = React.useId()
  return (
    <TooltipContext.Provider value={{ type, popupId }}>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipContext.Provider>
  )
}

type TooltipTriggerBaseProps = Omit<
  TooltipPrimitive.Trigger.Props,
  "children" | "delay" | "disabled"
> & {
  delay?: number
  disabled?: boolean
  iconLeft?: true | React.ReactNode
  iconRight?: true | React.ReactNode
  children?: React.ReactNode
}

function TooltipTrigger({
  className,
  children,
  render,
  iconLeft,
  iconRight,
  delay = 150,
  disabled,
  ...props
}: TooltipTriggerBaseProps) {
  const { type, popupId } = React.useContext(TooltipContext)

  if (render) {
    return (
      <TooltipPrimitive.Trigger
        data-slot="tooltip-trigger"
        delay={delay}
        disabled={disabled}
        closeOnClick={type === "description" ? false : undefined}
        aria-describedby={type === "description" ? popupId : undefined}
        render={render}
        className={className}
        {...props}
      >
        {children}
      </TooltipPrimitive.Trigger>
    )
  }

  const hasIcon = iconLeft !== undefined || iconRight !== undefined
  const renderIcon = (value: true | React.ReactNode) =>
    value === true ? <InfoGlyph /> : value
  const { rest: triggerLabel, last: trailingTriggerCharacter } =
    iconRight !== undefined
      ? splitTrailingCharacter(children)
      : { rest: children, last: null }

  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      data-component-item="tooltip-trigger"
      delay={delay}
      disabled={disabled}
      closeOnClick={type === "description" ? false : undefined}
      aria-describedby={type === "description" ? popupId : undefined}
      data-trigger-disabled={disabled ? "" : undefined}
      className={cn(
        tooltipInlineTriggerClass,
        disabled && "opacity-50",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          hasIcon
            ? tooltipTriggerLabelClass
            : "bg-[repeating-linear-gradient(to_right,var(--tooltip-underline)_0_4px,transparent_4px_8px)] box-decoration-slice bg-no-repeat pb-0.75 forced-colors:bg-none forced-colors:underline forced-colors:decoration-dashed forced-colors:underline-offset-4 [&_svg]:inline bg-size-[calc(round(down,100%-4px,8px)+4px)_1px] bg-position-[center_bottom]"
        )}
        data-component-item="tooltip-trigger-label"
      >
        {iconLeft !== undefined ? (
          <span
            className={cn(
              tooltipTriggerIconClass,
              "me-0.75! ms-0!"
            )}
            data-component-item="tooltip-trigger-icon"
          >
            {renderIcon(iconLeft)}
          </span>
        ) : null}
        {iconRight !== undefined ? triggerLabel : children}
        {iconRight !== undefined ? (
          <span className="whitespace-nowrap">
            {trailingTriggerCharacter}
            <span aria-hidden="true" className={"before:content-['‌']"}>
              <span
                className={tooltipTriggerIconClass}
                data-component-item="tooltip-trigger-icon"
              >
                {renderIcon(iconRight)}
              </span>
            </span>
          </span>
        ) : null}
      </span>
    </TooltipPrimitive.Trigger>
  )
}

function TooltipPortal({
  keepMounted,
  ...props
}: TooltipPrimitive.Portal.Props) {
  const { type } = React.useContext(TooltipContext)
  return (
    <TooltipPrimitive.Portal
      data-slot="tooltip-portal"
      keepMounted={keepMounted ?? type === "description"}
      {...props}
    />
  )
}

function TooltipPositioner({
  className,
  side = "top",
  align = "center",
  sideOffset = 6,
  ...props
}: TooltipPrimitive.Positioner.Props) {
  return (
    <TooltipPrimitive.Positioner
      data-slot="tooltip-positioner"
      data-component-item="tooltip-positioner"
      side={side}
      align={align}
      sideOffset={sideOffset}
      className={cn("z-50 print:hidden", className)}
      {...props}
    />
  )
}

function TooltipPopup({
  className,
  ...props
}: TooltipPrimitive.Popup.Props) {
  const { type, popupId } = React.useContext(TooltipContext)
  return (
    <TooltipPrimitive.Popup
      data-slot="tooltip-popup"
      data-component-item="tooltip-popup"
      id={type === "description" ? popupId : undefined}
      role={type === "description" ? "tooltip" : undefined}
      className={cn(tooltipPopupClass, className)}
      {...props}
    />
  )
}

export interface TooltipTitleProps extends React.ComponentProps<"div"> {
  shortcut?: React.ReactNode
}

function TooltipTitle({
  className,
  children,
  shortcut,
  ...props
}: TooltipTitleProps) {
  return (
    <div
      data-slot="tooltip-title"
      data-component-item="tooltip-title"
      className={cn("flex items-center gap-1.5 text-13-bold", className)}
      {...props}
    >
      {children}
      {shortcut ? (
        <span
          aria-hidden="true"
          className="flex items-center touch:hidden"
          data-component-item="tooltip-title-shortcut"
        >
          {shortcut}
        </span>
      ) : null}
    </div>
  )
}

function TooltipDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="tooltip-description"
      data-component-item="tooltip-description"
      className={cn("text-13-regular", className)}
      {...props}
    />
  )
}

function LinkPreviewIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className="size-4 shrink-0 text-icon-main-base"
      data-component-item="tooltip-link-icon"
    >
      <path
        d="M14.3333 8.00002C14.3333 11.4978 11.4978 14.3334 7.99999 14.3334C4.50219 14.3334 1.66666 11.4978 1.66666 8.00002C1.66666 4.50222 4.50219 1.66669 7.99999 1.66669C11.4978 1.66669 14.3333 4.50222 14.3333 8.00002Z"
        stroke="currentColor"
        strokeLinecap="square"
      />
      <path
        d="M8.00001 14.3334C6.52725 14.3334 5.33334 11.4978 5.33334 8.00002C5.33334 4.50222 6.52725 1.66669 8.00001 1.66669C9.47277 1.66669 10.6667 4.50222 10.6667 8.00002C10.6667 11.4978 9.47277 14.3334 8.00001 14.3334Z"
        stroke="currentColor"
        strokeLinecap="square"
      />
      <path d="M14 8H2" stroke="currentColor" strokeLinecap="square" />
    </svg>
  )
}

function formatPreviewHref(href: string) {
  return href
    .replace(/^https?:\/\//, "")
    .replace(/\/+$/, "")
}

export interface TooltipLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string
  disabled?: boolean
  iconLeft?: true | React.ReactNode
  iconRight?: true | React.ReactNode
  children?: React.ReactNode
}

function TooltipLink({
  href,
  disabled = false,
  iconLeft,
  iconRight,
  children,
  className,
  ...props
}: TooltipLinkProps) {
  const popupId = React.useId()
  const renderIcon = (value: true | React.ReactNode) =>
    value === true ? <InfoGlyph /> : value
  const hasIcon = iconLeft !== undefined || iconRight !== undefined

  return (
    <TooltipPrimitive.Root disableHoverablePopup>
      <TooltipContext.Provider value={{ type: "label", popupId }}>
        <TooltipPrimitive.Trigger
          data-component-item="tooltip-link"
          data-trigger-disabled={disabled ? "" : undefined}
          render={
            <a
              href={disabled ? undefined : href}
              target={disabled ? undefined : "_blank"}
              rel={disabled ? undefined : "noopener"}
              role={disabled ? "link" : undefined}
              aria-disabled={disabled ? true : undefined}
            />
          }
          className={cn(
            tooltipInlineTriggerClass,
            disabled && "opacity-50 pointer-events-none",
            className
          )}
        >
          <span
            className={cn(
              hasIcon
                ? tooltipTriggerLabelClass
                : "bg-[repeating-linear-gradient(to_right,var(--tooltip-underline)_0_4px,transparent_4px_8px)] box-decoration-slice bg-no-repeat pb-0.75 forced-colors:bg-none forced-colors:underline forced-colors:decoration-dashed forced-colors:underline-offset-4 [&_svg]:inline bg-size-[calc(round(down,100%-4px,8px)+4px)_1px] bg-position-[center_bottom]"
            )}
            data-component-item="tooltip-trigger-label"
          >
            {iconLeft !== undefined ? (
              <span
                className={cn(tooltipTriggerIconClass, "me-0.75! ms-0!")}
                data-component-item="tooltip-trigger-icon"
              >
                {renderIcon(iconLeft)}
              </span>
            ) : null}
            {children}
            {iconRight !== undefined ? (
              <span
                className={tooltipTriggerIconClass}
                data-component-item="tooltip-trigger-icon"
              >
                {renderIcon(iconRight)}
              </span>
            ) : null}
          </span>
        </TooltipPrimitive.Trigger>
        <TooltipPortal>
          <TooltipPositioner>
            <TooltipPopup className="flex-row items-center gap-1.5 ps-1.5">
              <LinkPreviewIcon />
              <span
                data-component-item="middle-truncation"
                dir="auto"
                data-middle-truncation=""
                data-measured=""
                className="group/middle-truncation relative inline-grid max-w-full min-w-0 grid-cols-[minmax(0,max-content)] overflow-x-clip whitespace-nowrap text-13-regular"
              >
                <span className="col-start-1 row-start-1 min-w-0 overflow-x-clip group-not-data-measured/middle-truncation:text-ellipsis">
                  <span className="[unicode-bidi:isolate]">
                    {formatPreviewHref(href)}
                  </span>
                </span>
              </span>
            </TooltipPopup>
          </TooltipPositioner>
        </TooltipPortal>
      </TooltipContext.Provider>
    </TooltipPrimitive.Root>
  )
}

export interface TooltipInfoProps {
  children: string
  disabled?: boolean
}

function TooltipInfo({ children, disabled = false }: TooltipInfoProps) {
  const popupId = React.useId()
  return (
    <TooltipContext.Provider value={{ type: "description", popupId }}>
      <TooltipPrimitive.Root disabled={disabled}>
        <TooltipPrimitive.Trigger
          data-slot="tooltip-info"
          aria-label={children}
          aria-describedby={popupId}
          disabled={disabled}
          render={<InfoButton />}
        />
        <TooltipPrimitive.Portal keepMounted>
          <TooltipPrimitive.Positioner
            side="top"
            align="center"
            sideOffset={6}
            className="z-50 print:hidden"
          >
            <TooltipPrimitive.Popup
              id={popupId}
              role="tooltip"
              data-slot="tooltip-popup"
              data-component-item="tooltip-popup"
              className={tooltipPopupClass}
            >
              <div
                data-slot="tooltip-description"
                data-component-item="tooltip-description"
                className="text-13-regular"
              >
                {children}
              </div>
            </TooltipPrimitive.Popup>
          </TooltipPrimitive.Positioner>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipContext.Provider>
  )
}

function InfoButton({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      data-component-item="tooltip-info"
      className={cn(
        "relative -m-1 inline-flex shrink-0 cursor-interactive touch-manipulation items-center justify-center p-1 before:pointer-events-none before:absolute before:inset-1 before:rounded-2 focus-visible:outline-hidden focus-visible:before:shadow-focus-ring group-data-disabled/field:pointer-events-none group-data-disabled/radio-field:pointer-events-none group-data-disabled/switch-field:pointer-events-none [:where([class~='group/checkbox-field']):has(button[data-disabled])_&]:pointer-events-none [:where([class~='group/option']):has(button[data-disabled])_&]:pointer-events-none",
        className
      )}
    >
      <InfoGlyph
        data-component-item="tooltip-info-icon"
        className="size-4 text-icon-main-weaker"
      />
    </button>
  )
}

// Legacy shadcn-style content wrapper kept for existing consumers.
function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1.5 text-meta-sm text-background shadow-base",
            "data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

const TooltipNamespace = Object.assign(Tooltip, {
  Root: Tooltip,
  Description: TooltipDescription,
  Info: TooltipInfo,
  Link: TooltipLink,
  Popup: TooltipPopup,
  Portal: TooltipPortal,
  Positioner: TooltipPositioner,
  Provider: TooltipProvider,
  Title: TooltipTitle,
  Trigger: TooltipTrigger,
})

export {
  TooltipNamespace as Tooltip,
  TooltipContent,
  TooltipDescription,
  TooltipInfo,
  TooltipLink,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTitle,
  TooltipTrigger,
}
