"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { cn } from "@/lib/cn"

const ListContext = React.createContext(false)

type ApiFieldContextValue = {
  open: boolean
  setOpen: (
    next: boolean,
    details?: CollapsiblePrimitive.Root.ChangeEventDetails
  ) => void
  disabled: boolean
  panelId: string
  triggerRef: React.RefObject<HTMLButtonElement | null>
  panelRef: React.RefObject<HTMLDivElement | null>
}

const ApiFieldContext = React.createContext<ApiFieldContextValue | null>(null)

function useApiFieldContext() {
  const value = React.useContext(ApiFieldContext)
  if (!value) {
    throw new Error("ApiField parts must be rendered inside ApiField")
  }
  return value
}

function createDetails(
  reason = "trigger-press"
): CollapsiblePrimitive.Root.ChangeEventDetails {
  let canceled = false
  return {
    reason,
    event: undefined,
    cancel() {
      canceled = true
    },
    get isCanceled() {
      return canceled
    },
    allowPropagation() {},
    isPropagationAllowed: true,
    trigger: undefined,
  } as unknown as CollapsiblePrimitive.Root.ChangeEventDetails
}

function ApiFieldList({
  className,
  children,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ListContext.Provider value={true}>
      <ul
        role="list"
        data-slot="api-field-list"
        data-component-item="api-field-list"
        className={cn(
          "m-0 flex min-w-0 list-none flex-col gap-1.5 p-0 *:mt-0!",
          className
        )}
        {...props}
      >
        {children}
      </ul>
    </ListContext.Provider>
  )
}

type ApiFieldRootProps = Omit<React.ComponentProps<"li">, "ref"> & {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean, eventDetails: unknown) => void
  disabled?: boolean
  ref?: React.Ref<HTMLElement>
}

function ApiFieldRoot({
  className,
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  ref,
  ...props
}: ApiFieldRootProps) {
  const inList = React.useContext(ListContext)
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = openProp ?? internalOpen
  const panelId = React.useId()
  const triggerRef = React.useRef<HTMLButtonElement | null>(null)
  const panelRef = React.useRef<HTMLDivElement | null>(null)

  const setOpen = React.useCallback(
    (next: boolean, details?: CollapsiblePrimitive.Root.ChangeEventDetails) => {
      const eventDetails = details ?? createDetails()
      onOpenChange?.(next, eventDetails)
      if (eventDetails.isCanceled) return
      if (openProp === undefined) setInternalOpen(next)
    },
    [onOpenChange, openProp]
  )

  const rootClassName = cn(
    "m-0 flex min-w-0 list-none flex-col rounded-box-8 p-0 [print-color-adjust:exact] data-open:bg-surface-special-gray forced-colors:data-open:border [[data-component-item=api-field]+&]:mt-1.5 [[data-component-item=api-field]+&]:[--folium-space:0.375rem]",
    className
  )

  const elementProps = {
    ...props,
    "data-slot": "api-field",
    "data-component-item": "api-field",
    "data-component": "api-field",
    "data-open": open ? "" : undefined,
    "data-closed": open ? undefined : "",
    className: rootClassName,
  }

  return (
    <ApiFieldContext.Provider
      value={{ open, setOpen, disabled, panelId, triggerRef, panelRef }}
    >
      <CollapsiblePrimitive.Root
        open={open}
        onOpenChange={(next, details) => setOpen(next, details)}
        disabled={disabled}
        render={inList ? <li /> : <div />}
        ref={ref as React.Ref<HTMLDivElement>}
        {...(elementProps as Record<string, unknown>)}
      >
        {children}
      </CollapsiblePrimitive.Root>
    </ApiFieldContext.Provider>
  )
}

function ApiFieldCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-card"
      data-component-item="api-field-card"
      className={cn(
        "relative flex min-w-0 flex-col overflow-hidden rounded-box-8 bg-surface-main-surface-1 shadow-weak-no-inset [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:z-1 after:rounded-box-8 after:shadow-(--shadow-part-inset) print:break-inside-avoid forced-colors:border",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-content"
      data-component-item="api-field-content"
      className={cn("flex min-w-0 flex-col gap-2.5 p-3", className)}
      {...props}
    />
  )
}

function ApiFieldHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-header"
      data-component-item="api-field-header"
      className={cn(
        "flex min-h-5 min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldName({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      data-slot="api-field-name"
      data-component-item="api-field-name"
      dir={props.dir ?? "ltr"}
      className={cn(
        "m-0 min-w-0 bg-transparent p-0 font-mono text-14-mono wrap-anywhere text-text-main-strong",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldRequired({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="api-field-required"
      data-component-item="api-field-required"
      className={cn(
        "text-text-alert-destructive after:content-['*'/''] forced-colors:text-[CanvasText]",
        className
      )}
      {...props}
    >
      <span className="sr-only select-none">{children ?? "required"}</span>
    </span>
  )
}

function ApiFieldType({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="api-field-type"
      data-component-item="api-field-type"
      dir={props.dir ?? "ltr"}
      className={cn(
        "min-w-0 font-mono text-14-mono wrap-anywhere text-text-main-weak",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldBadges({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-badges"
      data-component-item="api-field-badges"
      className={cn(
        "-my-px ms-auto flex shrink-0 flex-wrap items-center justify-end gap-2",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldDescription({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-description"
      data-component-item="api-field-description"
      dir={dir ?? "auto"}
      className={cn(
        "min-w-0 wrap-anywhere text-text-main-base not-in-[.folium]:text-15-regular *:first:mt-0 *:last:mb-0 ltr:text-left rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldChin({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-chin"
      data-component-item="api-field-chin"
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-2 border-t border-stroke-main-base py-2.5 ps-3 pe-2 wrap-anywhere text-text-main-weak *:m-0 not-in-[.folium]:text-15-regular *:not-data-[component-item=badge]:w-full *:not-data-[component-item=badge]:[unicode-bidi:plaintext] ltr:text-left rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldSummary({ className, hidden, ...props }: React.ComponentProps<"div">) {
  const ctx = useApiFieldContext()
  return (
    <div
      data-slot="api-field-summary"
      data-component-item="api-field-summary"
      hidden={hidden ?? (ctx.open || undefined)}
      className={cn(
        "flex min-w-0 items-center gap-2 border-t border-stroke-main-base bg-surface-main-surface-0 py-2 ps-3 pe-2 [print-color-adjust:exact] [[hidden]]:hidden print:[[data-component-item=api-field]:has(>[data-component-item=api-field-panel])>[data-component-item=api-field-card]>&]:hidden",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldNames({
  className,
  dir,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="api-field-names"
      data-component-item="api-field-names"
      dir={dir ?? "ltr"}
      className={cn(
        "min-w-0 flex-1 truncate font-mono text-14-mono text-text-main-strong [direction:ltr] [unicode-bidi:isolate] ltr:text-left rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldTrigger({
  className,
  onClick,
  disabled,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useApiFieldContext()
  return (
    <button
      ref={ctx.triggerRef}
      data-slot="api-field-trigger"
      data-component-item="api-field-trigger"
      data-panel-open={ctx.open ? "" : undefined}
      aria-controls={ctx.panelId}
      aria-expanded={ctx.open}
      disabled={disabled ?? ctx.disabled}
      tabIndex={0}
      type="button"
      className={cn(
        "ms-auto flex h-7 shrink-0 cursor-interactive touch-manipulation items-center justify-center rounded-6 px-3 text-14-bold whitespace-nowrap text-text-main-base outline-hidden transition-colors duration-150 select-none focus-visible:shadow-focus-ring motion-reduce:transition-none print:hidden forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 not-data-disabled:hover:bg-surface-hover-base not-data-disabled:hover:text-text-main-strong",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const next = !ctx.open
        ctx.setOpen(next, createDetails())
        if (next) {
          requestAnimationFrame(() => ctx.panelRef.current?.focus())
        }
      }}
      {...props}
    />
  )
}

type ApiFieldPanelProps = React.ComponentProps<"div"> & {
  keepMounted?: boolean
  hiddenUntilFound?: boolean
}

function ApiFieldPanel({
  className,
  keepMounted,
  hiddenUntilFound,
  children,
  ...props
}: ApiFieldPanelProps) {
  const ctx = useApiFieldContext()
  return (
    <CollapsiblePrimitive.Panel
      ref={ctx.panelRef}
      id={ctx.panelId}
      role="group"
      tabIndex={-1}
      keepMounted={keepMounted}
      hiddenUntilFound={hiddenUntilFound}
      data-slot="api-field-panel"
      data-component-item="api-field-panel"
      data-component="api-field-panel"
      className={cn(
        "h-[min(var(--collapsible-panel-height),var(--expand-cap,100dvh))] overflow-hidden outline-hidden transition-[height] duration-(--expand-duration,200ms) ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:h-0 data-ending-style:ease-[cubic-bezier(0.2,0,0,1)] data-starting-style:h-0 motion-reduce:transition-none print:block! print:h-auto! print:overflow-visible [&[hidden]:not([hidden='until-found'])]:hidden",
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-2 px-1.5 pt-2 pb-1.5 transition-opacity duration-120 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [[data-ending-style]>&]:opacity-0 [[data-ending-style]>&]:duration-(--expand-fade,100ms) [[data-ending-style]>&]:ease-[cubic-bezier(0.32,0,0.67,0)] [[data-starting-style]>&]:opacity-0">
        {children}
      </div>
    </CollapsiblePrimitive.Panel>
  )
}

function ApiFieldClose({
  className,
  onClick,
  disabled,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useApiFieldContext()
  return (
    <button
      data-slot="api-field-close"
      data-component-item="api-field-close"
      data-panel-open={ctx.open ? "" : undefined}
      aria-controls={ctx.panelId}
      aria-expanded={ctx.open}
      disabled={disabled ?? ctx.disabled}
      tabIndex={0}
      type="button"
      className={cn(
        "flex h-8 w-full cursor-interactive touch-manipulation items-center justify-center rounded-6 px-2.5 text-14-bold text-text-main-base outline-hidden transition-colors duration-150 select-none focus-visible:shadow-focus-ring motion-reduce:transition-none print:hidden forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 not-data-disabled:hover:bg-surface-hover-base not-data-disabled:hover:text-text-main-strong",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.setOpen(false, createDetails())
        requestAnimationFrame(() => {
          ctx.triggerRef.current?.focus()
          ctx.triggerRef.current?.scrollIntoView?.({ block: "nearest" })
        })
      }}
      {...props}
    />
  )
}

/* Legacy flat names re-exported as aliases for existing consumers. */
const ApiFieldDisclosure = ApiFieldRoot
const ApiFieldDisclosureTrigger = ApiFieldTrigger
const ApiFieldDisclosureContent = ApiFieldPanel
const ApiFieldMeta = ApiFieldChin
const ApiFieldFooter = ApiFieldChin

const ApiField = Object.assign(ApiFieldRoot, {
  List: ApiFieldList,
  Root: ApiFieldRoot,
  Card: ApiFieldCard,
  Content: ApiFieldContent,
  Header: ApiFieldHeader,
  Name: ApiFieldName,
  Required: ApiFieldRequired,
  Type: ApiFieldType,
  Badges: ApiFieldBadges,
  Description: ApiFieldDescription,
  Chin: ApiFieldChin,
  Summary: ApiFieldSummary,
  Names: ApiFieldNames,
  Trigger: ApiFieldTrigger,
  Panel: ApiFieldPanel,
  Close: ApiFieldClose,
})

export {
  ApiField,
  ApiFieldBadges,
  ApiFieldCard,
  ApiFieldChin,
  ApiFieldClose,
  ApiFieldContent,
  ApiFieldDescription,
  ApiFieldDisclosure,
  ApiFieldDisclosureContent,
  ApiFieldDisclosureTrigger,
  ApiFieldFooter,
  ApiFieldHeader,
  ApiFieldList,
  ApiFieldMeta,
  ApiFieldName,
  ApiFieldNames,
  ApiFieldPanel,
  ApiFieldRequired,
  ApiFieldRoot,
  ApiFieldSummary,
  ApiFieldTrigger,
  ApiFieldType,
}
