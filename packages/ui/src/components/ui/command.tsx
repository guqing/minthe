"use client"

import * as React from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/cn"

type CommandContextValue = {
  query: string
  setQuery: (query: string) => void
  closeDialog?: () => void
}

const CommandContext = React.createContext<CommandContextValue>({
  query: "",
  setQuery: () => {},
})

type CommandContentContextValue = { loading: boolean }
const CommandContentContext = React.createContext<CommandContentContextValue>({
  loading: false,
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

const dialogContext = React.createContext<{
  close: () => void
} | null>(null)

function CommandDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: DialogPrimitive.Root.Props) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const resolvedOpen = isControlled ? open : internalOpen
  const handleOpenChange = React.useCallback(
    (nextOpen: boolean, eventDetails: any) => {
      if (!isControlled) setInternalOpen(nextOpen)
      onOpenChange?.(nextOpen, eventDetails)
    },
    [isControlled, onOpenChange]
  )
  const contextValue = React.useMemo(
    () => ({
      close: () => handleOpenChange(false, undefined),
    }),
    [handleOpenChange]
  )
  return (
    <dialogContext.Provider value={contextValue}>
      <DialogPrimitive.Root
        data-slot="command-dialog"
        open={resolvedOpen}
        onOpenChange={handleOpenChange}
        {...props}
      >
        {children}
      </DialogPrimitive.Root>
    </dialogContext.Provider>
  )
}

function CommandTrigger({
  ...props
}: DialogPrimitive.Trigger.Props) {
  return (
    <DialogPrimitive.Trigger
      data-slot="command-trigger"
      {...props}
    />
  )
}

function CommandClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="command-close" {...props} />
}

function CommandPortal(props: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="command-portal" {...props} />
}

function CommandBackdrop({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="command-backdrop"
      data-component-item="command-backdrop"
      className={cn(
        "fixed inset-0 z-50 min-h-dvh bg-surface-elements-backdrop transition-opacity duration-70 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:opacity-0 data-ending-style:duration-120 data-ending-style:ease-[cubic-bezier(0.32,0,0.67,0)] data-starting-style:opacity-0 motion-reduce:transition-none print:hidden",
        className
      )}
      {...props}
    />
  )
}

function CommandViewport({
  className,
  ...props
}: DialogPrimitive.Viewport.Props) {
  return (
    <DialogPrimitive.Viewport
      data-slot="command-viewport"
      data-component-item="command-viewport"
      className={cn(
        "fixed inset-0 z-50 flex items-start justify-center overscroll-contain p-4 pt-[10vh] data-ending-style:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

function CommandPopup({
  className,
  ...props
}: DialogPrimitive.Popup.Props) {
  return (
    <DialogPrimitive.Popup
      data-slot="command-popup"
      data-component-item="command-popup"
      className={cn(
        "relative flex max-h-full w-155 max-w-full translate-y-[calc(-0.625rem*var(--nested-dialogs))] scale-[calc(1-0.04*var(--nested-dialogs))] flex-col gap-1 rounded-box-8 bg-surface-main-surface-sunken-1 p-1 shadow-stronger outline-hidden transition-[opacity,scale,translate] duration-[70ms,250ms,250ms] ease-[cubic-bezier(0.23,1,0.32,1),cubic-bezier(0.22,1,0.36,1),cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,scale,translate] data-ending-style:opacity-0 data-ending-style:duration-[120ms,250ms,250ms] data-ending-style:ease-[cubic-bezier(0.32,0,0.67,0),cubic-bezier(0.22,1,0.36,1),cubic-bezier(0.22,1,0.36,1)] data-starting-style:opacity-0 motion-reduce:transition-none forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2",
        className
      )}
      {...props}
    />
  )
}

function CommandTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="command-title"
      data-component-item="command-title"
      className={cn("sr-only select-none", className)}
      {...props}
    />
  )
}

function CommandRoot({
  items,
  value,
  defaultValue,
  onValueChange,
  open = true,
  inline = true,
  autoHighlight = "always",
  keepHighlight = true,
  children,
  filter,
  ...props
}: Omit<AutocompletePrimitive.Root.Props<any>, "value" | "onValueChange"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  inline?: boolean
  autoHighlight?: boolean | "always"
  keepHighlight?: boolean
}) {
  const [internalQuery, setInternalQuery] = React.useState(
    typeof defaultValue === "string" ? defaultValue : ""
  )
  const resolvedQuery = typeof value === "string" ? value : internalQuery
  const contextValue = React.useMemo<CommandContextValue>(
    () => ({
      query: resolvedQuery,
      setQuery: (next) => {
        if (typeof value !== "string") setInternalQuery(next)
        onValueChange?.(next)
      },
    }),
    [resolvedQuery, value, onValueChange]
  )
  return (
    <AutocompletePrimitive.Root
      data-slot="command-root"
      items={items}
      open={open}
      inline={inline}
      autoHighlight={autoHighlight}
      keepHighlight={keepHighlight}
      filter={filter}
      {...(value !== undefined ? { value } : {})}
      {...(defaultValue !== undefined ? { defaultValue } : {})}
      onValueChange={(next, details) => {
        if (typeof value !== "string") setInternalQuery(next)
        onValueChange?.(next)
        void details
      }}
      {...props}
    >
      <CommandContext.Provider value={contextValue}>
        {children}
      </CommandContext.Provider>
    </AutocompletePrimitive.Root>
  )
}

function CommandInput({
  className,
  enterKeyHint = "go",
  ...props
}: AutocompletePrimitive.Input.Props) {
  return (
    <AutocompletePrimitive.Input
      data-slot="command-input"
      data-component-item="command-input"
      enterKeyHint={enterKeyHint}
      className={cn(
        "h-10 w-full shrink-0 rounded-(--corner-box-8-inset) border-0 bg-surface-main-surface-1 px-2.5 text-14-regular text-text-main-strong shadow-weak outline-hidden placeholder:text-text-main-weak focus:ring-0 forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2",
        className
      )}
      {...props}
    />
  )
}

function CommandContent({
  className,
  loading = false,
  children,
  ...props
}: React.ComponentProps<"div"> & { loading?: boolean }) {
  const hasLoading = hasChildOfType(children, CommandLoading)
  return (
    <CommandContentContext.Provider value={{ loading }}>
      <div
        data-slot="command-scroll-area"
        data-component-item="command-scroll-area"
        role="presentation"
        className="relative flex after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] print:h-auto print:max-h-none h-76 min-h-0 w-full shrink rounded-(--corner-box-8-inset) bg-surface-main-surface-0 after:shadow-weak forced-colors:border"
      >
        <div
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-auto overscroll-contain outline-hidden focus-visible:shadow-focus-ring print:overflow-visible forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 focus-visible:rounded-(--corner-box-8-inset) base-ui-disable-scrollbar"
        >
          <div
            role="presentation"
            data-slot="command-content"
            data-component-item="command-content"
            className={cn(
              "flex w-full min-w-0 flex-col [&.flex-row]:min-w-fit [&.grid]:min-w-fit min-h-full p-1",
              className
            )}
            {...props}
          >
            {children}
            {loading && !hasLoading ? <CommandLoading /> : null}
          </div>
        </div>
      </div>
    </CommandContentContext.Provider>
  )
}

function CommandQuery() {
  const { query } = React.useContext(CommandContext)
  return <>{query}</>
}

function CommandEmptyTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-empty-title"
      data-component-item="command-empty-title"
      dir="auto"
      className={cn(
        "max-w-[min(100%,24rem)] truncate text-14-regular text-text-main-strong",
        className
      )}
      {...props}
    />
  )
}

function CommandEmptyDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-empty-description"
      data-component-item="command-empty-description"
      dir="auto"
      className={cn(
        "max-w-[min(100%,24rem)] text-13-regular text-balance wrap-break-word text-text-main-weak",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  children,
  ...props
}: AutocompletePrimitive.Empty.Props) {
  const { loading } = React.useContext(CommandContentContext)
  return (
    <AutocompletePrimitive.Empty
      data-slot="command-empty"
      data-component-item="command-empty"
      className={cn(
        "text-center not-empty:flex not-empty:flex-1 not-empty:flex-col not-empty:items-center not-empty:justify-center not-empty:gap-0.5 not-empty:px-4 not-empty:py-6",
        className
      )}
      {...props}
    >
      {loading ? null : (
        children ?? (
          <>
            <CommandEmptyTitle>
              No results for “<CommandQuery />”
            </CommandEmptyTitle>
            <CommandEmptyDescription>
              Try a different search
            </CommandEmptyDescription>
          </>
        )
      )}
    </AutocompletePrimitive.Empty>
  )
}

function CommandList({
  className,
  ...props
}: AutocompletePrimitive.List.Props) {
  return (
    <AutocompletePrimitive.List
      data-slot="command-list"
      data-component-item="command-list"
      className={cn(
        "flex flex-col outline-hidden forced-colors:outline-0",
        className
      )}
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: AutocompletePrimitive.Group.Props) {
  return (
    <AutocompletePrimitive.Group
      data-slot="command-group"
      data-component-item="command-group"
      className={className}
      {...props}
    />
  )
}

function CommandGroupLabel({
  className,
  ...props
}: AutocompletePrimitive.GroupLabel.Props) {
  return (
    <AutocompletePrimitive.GroupLabel
      data-slot="command-group-label"
      data-component-item="command-group-label"
      className={cn(
        "flex items-center gap-2 px-1.5 py-1 text-13-regular text-text-main-weak select-none",
        className
      )}
      {...props}
    />
  )
}

function CommandCollection({
  ...props
}: AutocompletePrimitive.Collection.Props) {
  return <AutocompletePrimitive.Collection {...props} />
}

const commandItemClass =
  "group/item flex min-h-8 cursor-default touch-manipulation scroll-my-1 items-center gap-2 rounded-(--corner-box-8-inset-item) p-1.5 text-14-regular text-text-main-base outline-hidden select-none forced-colors:outline-0 forced-colors:outline-solid [&>svg]:mt-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:self-start [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-highlighted:bg-surface-hover-base forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight]"

function CommandItem({
  className,
  closeOnClick = true,
  onClick,
  render,
  ...props
}: AutocompletePrimitive.Item.Props & { closeOnClick?: boolean }) {
  const dialog = React.useContext(dialogContext)
  return (
    <AutocompletePrimitive.Item
      data-slot="command-item"
      data-component-item="command-item"
      render={
        render ??
        ((renderProps, state) => (
          <div {...renderProps} aria-selected={state.highlighted} />
        ))
      }
      className={cn(commandItemClass, className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented && closeOnClick) dialog?.close()
      }}
      {...props}
    />
  )
}

function CommandLinkItem({
  className,
  closeOnClick = true,
  onClick,
  href,
  target,
  rel,
  render,
  ...props
}: AutocompletePrimitive.Item.Props & {
  closeOnClick?: boolean
  href?: string
  target?: string
  rel?: string
}) {
  const dialog = React.useContext(dialogContext)
  return (
    <AutocompletePrimitive.Item
      data-slot="command-link-item"
      data-component-item="command-link-item"
      render={
        render ??
        ((renderProps, state) => (
          <a
            {...renderProps}
            href={href}
            target={target}
            rel={
              rel ??
              (target && target !== "_self" ? "noopener noreferrer" : undefined)
            }
            aria-selected={state.highlighted}
          />
        ))
      }
      className={cn(commandItemClass, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const nativeEvent = event as unknown as React.MouseEvent
        const modified =
          nativeEvent.metaKey ||
          nativeEvent.ctrlKey ||
          nativeEvent.shiftKey ||
          nativeEvent.altKey ||
          (nativeEvent as unknown as MouseEvent).button === 1
        if (!closeOnClick || modified || (target && target !== "_self")) return
        dialog?.close()
      }}
      {...props}
    />
  )
}

function CommandItemText({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-item-text"
      data-component-item="command-item-text"
      dir="auto"
      className={cn(
        "min-w-0 flex-1 truncate ltr:text-left rtl:text-right [&_mark]:rounded-2 [&_mark]:bg-surface-special-gray [&_mark]:[box-decoration-break:clone] [&_mark]:text-text-main-strong [&_mark]:[print-color-adjust:exact] [&_mark_b]:[font-weight:inherit]",
        className
      )}
      {...props}
    />
  )
}

function CommandItemDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-item-description"
      data-component-item="command-item-description"
      dir="auto"
      className={cn(
        "line-clamp-2 min-w-0 text-13-regular text-text-main-weak [&_mark]:rounded-2 [&_mark]:bg-surface-special-gray [&_mark]:[box-decoration-break:clone] [&_mark]:text-text-main-strong [&_mark]:[print-color-adjust:exact] [&_mark_b]:[font-weight:inherit]",
        className
      )}
      {...props}
    />
  )
}

function CommandItemMeta({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-item-meta"
      data-component-item="command-item-meta"
      className={cn(
        "ms-auto shrink-0 text-13-regular whitespace-nowrap text-text-main-weak tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function CommandItemShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-item-shortcut"
      data-component-item="command-item-shortcut"
      aria-hidden="true"
      className={cn(
        "ms-auto flex shrink-0 items-center gap-1.5 whitespace-nowrap [@media(pointer:coarse)]:hidden [&>kbd+kbd]:-ms-0.5",
        className
      )}
      {...props}
    />
  )
}

function CommandItemPath({
  segments,
  max = 3,
  className,
  ...props
}: React.ComponentProps<"span"> & {
  segments: string[]
  max?: number
}) {
  const limit = Math.max(3, max)
  const shown =
    segments.length <= limit
      ? segments
      : [
          segments[0],
          "…",
          ...segments.slice(segments.length - (limit - 1)),
        ]
  return (
    <span
      data-slot="command-item-path"
      data-component-item="command-item-path"
      className={cn(
        "flex h-lh max-w-[min(16rem,50%)] min-w-0 shrink items-center gap-1.5 text-13-regular whitespace-nowrap text-text-main-weak",
        className
      )}
      {...props}
    >
      <span className="sr-only select-none" dir="auto">
        {segments.join(" / ")}
      </span>
      {shown.map((segment, index) => (
        <React.Fragment key={`${segment}-${index}`}>
          {index > 0 ? (
            <span
              aria-hidden="true"
              className="shrink-0 text-icon-main-weak"
              data-component-item="command-item-path-separator"
            >
              {segment === "…" ? "" : "/"}
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className="min-w-0 truncate"
            data-component-item="command-item-path-label"
            dir="auto"
          >
            {segment}
          </span>
        </React.Fragment>
      ))}
    </span>
  )
}

function CommandHighlight({
  text,
  query,
  locale,
}: {
  text: string
  query: string
  locale?: string
}) {
  if (!query) return <>{text}</>
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const regex = new RegExp(`(${escaped})`, "gi")
  const parts = text.split(regex)
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark data-component-item="command-highlight" key={index}>
            {part}
          </mark>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        )
      )}
    </>
  )
}

function CommandLoading({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const { loading } = React.useContext(CommandContentContext)
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      data-command-loading=""
      data-slot="command-loading"
      data-component-item="command-loading"
      className={cn(
        "flex flex-col not-empty:[[role=listbox]:not(:has([role=option]))~&]:flex-1 not-empty:[[role=listbox]:not(:has([role=option]))~&]:items-center not-empty:[[role=listbox]:not(:has([role=option]))~&]:justify-center",
        className
      )}
      {...props}
    >
      {loading ? (
        children ?? (
          <span className="flex items-center gap-2 px-2 py-3 text-13-regular text-text-main-base">
            <span
              aria-hidden="true"
              className="size-4 shrink-0 animate-spin rounded-full border-2 border-stroke-main-strong border-t-transparent"
              data-component-item="command-loading-spinner"
            />
            <span data-component-item="command-loading-label">
              Loading results
            </span>
          </span>
        )
      ) : null}
    </div>
  )
}

function CommandStatus({
  className,
  ...props
}: AutocompletePrimitive.Status.Props) {
  return (
    <AutocompletePrimitive.Status
      data-slot="command-status"
      data-component-item="command-status"
      className={cn(
        "text-13-regular text-text-main-base not-empty:flex not-empty:min-h-8 not-empty:items-center not-empty:px-2 not-empty:py-1",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: AutocompletePrimitive.Separator.Props) {
  return (
    <AutocompletePrimitive.Separator
      data-slot="command-separator"
      data-component-item="command-separator"
      className={cn("py-1 text-stroke-main-strong [input+&]:py-0", className)}
      {...props}
    >
      <div
        data-component-item="command-separator-line"
        className="h-px origin-top scale-y-50 bg-[repeating-linear-gradient(to_right,currentColor_0_4px,transparent_4px_8px)] bg-size-[calc(round(down,100%-4px,8px)+4px)_100%] bg-center bg-no-repeat forced-colors:h-0 forced-colors:scale-y-100 forced-colors:border-t forced-colors:border-dashed forced-colors:bg-none"
      />
    </AutocompletePrimitive.Separator>
  )
}

function CommandFooter({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-footer"
      data-component-item="command-footer"
      className={cn(
        "flex w-full shrink-0 items-center gap-5 overflow-hidden px-2.5 py-1.5 text-13-bold text-text-main-base max-sm:gap-2 [@media(pointer:coarse)]:hidden [&>:first-child:not(:only-child)]:me-auto",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <CommandCloseHint />
          <CommandNavigateHint />
          <CommandSelectHint />
        </>
      )}
    </div>
  )
}

function CommandHint({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-hint"
      data-component-item="command-hint"
      className={cn(
        "flex shrink-0 items-center gap-1.5 whitespace-nowrap [&>kbd+kbd]:-ms-0.5",
        className
      )}
      {...props}
    />
  )
}

function CommandCloseHint({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <CommandHint
      data-component-item="command-close-hint"
      className={className}
      {...props}
    >
      {children ?? (
        <>
          <Kbd esc />
          Close
        </>
      )}
    </CommandHint>
  )
}

function CommandNavigateHint({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <CommandHint
      data-component-item="command-navigate-hint"
      className={className}
      {...props}
    >
      {children ?? (
        <>
          <Kbd down />
          <Kbd up />
          Navigate
        </>
      )}
    </CommandHint>
  )
}

function CommandSelectHint({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <CommandHint
      data-component-item="command-select-hint"
      className={className}
      {...props}
    >
      {children ?? (
        <>
          <Kbd enter />
          Select
        </>
      )}
    </CommandHint>
  )
}

const useFilter = AutocompletePrimitive.useFilter
const useFilteredItems = AutocompletePrimitive.useFilteredItems

const CommandNamespace = Object.assign(Command, {
  Root: CommandRoot,
  Backdrop: CommandBackdrop,
  CloseHint: CommandCloseHint,
  Collection: CommandCollection,
  Content: CommandContent,
  Dialog: CommandDialog,
  Empty: CommandEmpty,
  EmptyDescription: CommandEmptyDescription,
  EmptyTitle: CommandEmptyTitle,
  Footer: CommandFooter,
  Group: CommandGroup,
  GroupLabel: CommandGroupLabel,
  Input: CommandInput,
  Item: CommandItem,
  ItemPath: CommandItemPath,
  ItemText: CommandItemText,
  List: CommandList,
  Loading: CommandLoading,
  NavigateHint: CommandNavigateHint,
  Popup: CommandPopup,
  Portal: CommandPortal,
  Query: CommandQuery,
  SelectHint: CommandSelectHint,
  Separator: CommandSeparator,
  Title: CommandTitle,
  Trigger: CommandTrigger,
  Viewport: CommandViewport,
})

export {
  CommandNamespace as Command,
  CommandBackdrop,
  CommandClose,
  CommandCloseHint,
  CommandCollection,
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandEmptyDescription,
  CommandEmptyTitle,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandHighlight,
  CommandHint,
  CommandInput,
  CommandItem,
  CommandItemDescription,
  CommandItemMeta,
  CommandItemPath,
  CommandItemShortcut,
  CommandItemText,
  CommandLinkItem,
  CommandList,
  CommandLoading,
  CommandNavigateHint,
  CommandPopup,
  CommandPortal,
  CommandQuery,
  CommandRoot,
  CommandSelectHint,
  CommandSeparator,
  CommandStatus,
  CommandTitle,
  CommandTrigger,
  CommandViewport,
  useFilter,
  useFilteredItems,
}

// Legacy flat Command helper kept for existing consumers.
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
    <AutocompletePrimitive.Root
      items={items}
      itemToStringValue={(item) => item.label}
      {...props}
    >
      <AutocompletePrimitive.Input
        data-slot="command-input"
        placeholder={placeholder}
        className={cn(
          "h-9 w-full rounded-md border border-input bg-surface-raised px-2.5 text-body shadow-weak outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:shadow-focus-ring",
          inputClassName
        )}
      />
      <AutocompletePrimitive.Portal>
        <AutocompletePrimitive.Positioner sideOffset={4} className="isolate z-50">
          <AutocompletePrimitive.Popup
            data-slot="command-content"
            className={cn(
              "z-50 flex max-h-80 w-(--anchor-width) min-w-56 flex-col overflow-hidden rounded-lg bg-popover p-1 text-body text-popover-foreground shadow-base outline-none",
              className
            )}
          >
            <AutocompletePrimitive.Empty
              data-slot="command-empty"
              className="px-2 py-3 text-meta-sm text-muted-foreground"
            >
              {emptyText}
            </AutocompletePrimitive.Empty>
            <AutocompletePrimitive.List
              data-slot="command-list"
              className="flex flex-col gap-0.5 overflow-y-auto"
            >
              {(item: CommandItemData) => (
                <AutocompletePrimitive.Item
                  key={item.value}
                  value={item}
                  data-slot="command-item"
                  render={(renderProps, state) => (
                    <div {...renderProps} aria-selected={state.highlighted} />
                  )}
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
                </AutocompletePrimitive.Item>
              )}
            </AutocompletePrimitive.List>
          </AutocompletePrimitive.Popup>
        </AutocompletePrimitive.Positioner>
      </AutocompletePrimitive.Portal>
    </AutocompletePrimitive.Root>
  )
}
