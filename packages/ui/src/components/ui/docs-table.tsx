"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"

export type DocsTableVariant = "minimal" | "grid"
export type DocsTableLayout = "equal" | "auto"
export type DocsTableAlign = "start" | "center" | "end"
export type DocsTableCellVariant = "subtle" | "strong"

type TableStatusContextValue = {
  setStatus: (value: string) => void
}

const TableStatusContext = React.createContext<TableStatusContextValue>({
  setStatus: () => {},
})

const rootBase =
  "relative flex min-w-0 flex-col gap-3 [--docs-table-line:var(--stroke-main-base)] not-in-[.folium]:text-15-regular in-data-[component-item=alert]:[--docs-table-line:var(--alert-stroke-strong,var(--stroke-main-strong))] in-data-[component-item=frame-content]:[--docs-table-line:var(--stroke-main-strong)] in-[.not-folium]:text-15-regular print:block [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:[--docs-table-line:var(--stroke-main-strong)] [--docs-table-cell-py:1.25rem] [--docs-table-edge:0px] [--docs-table-frame:0px] [--docs-table-head-bg:transparent] [--docs-table-head-py:0.75rem] [--docs-table-line-bottom:1px] [--docs-table-line-start:0px] [--docs-table-line-top:0px] [--docs-table-radius:0px] [--docs-table-body-bg:transparent] [--docs-table-rail:0px] [--docs-table-room:2px] [--docs-table-track:-1.5px] [--docs-table-shift:0px] has-[[rowspan]:not([rowspan='1'])]:[--docs-table-edge:0.75rem]"

const gridRoot =
  "[--docs-table-cell-py:0.625rem] [--docs-table-edge:0.75rem] [--docs-table-frame:1px] [--docs-table-head-bg:var(--surface-main-surface-sunken-1)] [--docs-table-head-py:0.25rem] [--docs-table-line-bottom:0px] [--docs-table-line-start:1px] [--docs-table-line-top:1px] [--docs-table-radius:var(--corner-box-6)] [--docs-table-rail:1px] [--docs-table-room:0px] [--docs-table-track:8px] [--docs-table-shift:1px] [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:[--docs-table-line:var(--stroke-main-strong)] [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:[--docs-table-head-bg:var(--surface-main-surface-sunken-2)] dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:[--docs-table-head-bg:var(--surface-main-surface-0)] [[data-component-item=alert]:not([data-variant=default])_&]:[--docs-table-head-bg:var(--alert-stroke)] [--docs-table-body-bg:transparent] in-data-[component-item=frame-content]:[--docs-table-body-bg:var(--surface-main-surface-0)]"

export interface DocsTableRootProps
  extends React.ComponentProps<"div"> {
  variant?: DocsTableVariant
}

function DocsTableRoot({
  variant = "minimal",
  className,
  children,
  ...props
}: DocsTableRootProps) {
  const [status, setStatus] = React.useState("")
  return (
    <TableStatusContext.Provider value={{ setStatus }}>
      <div
        data-slot="docs-table"
        data-component="docs-table"
        data-component-item="docs-table"
        data-variant={variant}
        className={cn(rootBase, variant === "grid" && gridRoot, className)}
        {...props}
      >
        {children}
        <output
          data-slot="docs-table-status"
          data-component-item="docs-table-status"
          aria-atomic="true"
          aria-live="polite"
          className="sr-only select-none"
        >
          {status}
        </output>
      </div>
    </TableStatusContext.Provider>
  )
}

const scrollerClass =
  "group/docs-table-scroller scroll-area-scrollbar relative -mx-(--docs-table-room) overflow-x-auto overflow-y-hidden overscroll-x-none rounded-(--docs-table-radius) border-(length:--docs-table-frame) border-(--docs-table-line) bg-(--docs-table-body-bg) px-(--docs-table-room) outline-hidden focus-visible:shadow-focus-ring supports-[not_selector(::-webkit-scrollbar-thumb)]:data-overflowing:[scrollbar-color:var(--icon-main-base)_transparent] print:overflow-visible print:rounded-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 data-overflowing:[&::-webkit-scrollbar-thumb]:bg-icon-main-base [&::-webkit-scrollbar-track:horizontal]:mx-(--docs-table-track)"

const tableBase =
  "-ms-(--docs-table-shift) -mt-(--docs-table-shift) border-separate border-spacing-0 border-(--docs-table-line) group-data-rail/docs-table-scroller:border-b-(length:--docs-table-rail) print:w-full print:table-auto"

const tableLayout: Record<DocsTableLayout, string> = {
  equal:
    "w-[calc(100%+var(--docs-table-shift))] table-fixed [--docs-table-column:7.5rem] [--docs-table-wrap:anywhere]",
  auto: "min-w-[calc(100%+var(--docs-table-shift))] table-auto [--docs-table-column:initial] [--docs-table-wrap:break-word]",
}

export interface DocsTableContentProps
  extends React.ComponentProps<"table"> {
  layout?: DocsTableLayout
}

function DocsTableContent({
  layout = "equal",
  className,
  children,
  ...props
}: DocsTableContentProps) {
  const scrollerRef = React.useRef<HTMLDivElement | null>(null)
  const [overflowing, setOverflowing] = React.useState<boolean | null>(null)

  React.useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    const check = () => setOverflowing(el.scrollWidth > el.clientWidth + 1)
    check()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={scrollerRef}
      data-slot="docs-table-scroller"
      data-component-item="docs-table-scroller"
      data-overflowing={overflowing ? "" : undefined}
      tabIndex={overflowing === false ? undefined : 0}
      className={scrollerClass}
    >
      <table
        data-slot="docs-table-content"
        data-component-item="docs-table-content"
        data-layout={layout}
        className={cn(tableBase, tableLayout[layout], className)}
        {...props}
      >
        {children}
      </table>
    </div>
  )
}

function DocsTableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="docs-table-header"
      data-component-item="docs-table-header"
      className={cn("bg-(--docs-table-head-bg) [print-color-adjust:exact]", className)}
      {...props}
    />
  )
}

function DocsTableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="docs-table-body"
      data-component-item="docs-table-body"
      className={className}
      {...props}
    />
  )
}

function DocsTableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="docs-table-row"
      data-component-item="docs-table-row"
      className={cn("print:break-inside-avoid", className)}
      {...props}
    />
  )
}

function alignClass(align: DocsTableAlign | undefined) {
  if (align === "center") return "text-center"
  if (align === "end") return "text-end"
  return "text-start"
}

const cellBase =
  "w-[calc(var(--docs-table-column)*var(--docs-table-span,1))] border-s-(length:--docs-table-line-start) border-t-(length:--docs-table-line-top) border-b-(length:--docs-table-line-bottom) border-(--docs-table-line) px-3 py-(--docs-table-cell-py) align-top [overflow-wrap:var(--docs-table-wrap)] first:ps-(--docs-table-edge) last:pe-(--docs-table-edge) **:data-[component-item=badge]:align-baseline print:w-auto print:wrap-anywhere [&_:is(a,code)]:[overflow-wrap:var(--docs-table-wrap)] [thead>tr>&]:py-(--docs-table-head-py)"

export interface DocsTableHeaderCellProps
  extends Omit<React.ComponentProps<"th">, "align"> {
  align?: DocsTableAlign
}

function DocsTableHeaderCell({
  align = "start",
  className,
  ...props
}: DocsTableHeaderCellProps) {
  return (
    <th
      scope="col"
      data-slot="docs-table-header-cell"
      data-component-item="docs-table-header-cell"
      className={cn(
        cellBase,
        "font-normal text-(--alert-ink,var(--text-main-base)) forced-colors:font-medium",
        alignClass(align),
        className
      )}
      {...props}
    />
  )
}

export interface DocsTableRowHeaderProps
  extends Omit<React.ComponentProps<"th">, "align"> {
  align?: DocsTableAlign
}

function DocsTableRowHeader({
  align = "start",
  className,
  ...props
}: DocsTableRowHeaderProps) {
  return (
    <th
      scope="row"
      data-slot="docs-table-row-header"
      data-component-item="docs-table-row-header"
      className={cn(
        cellBase,
        "bg-(--docs-table-head-bg) font-normal text-(--alert-ink,var(--text-main-base)) [print-color-adjust:exact] forced-colors:font-medium",
        alignClass(align),
        className
      )}
      {...props}
    />
  )
}

export interface DocsTableCellProps
  extends Omit<React.ComponentProps<"td">, "align"> {
  align?: DocsTableAlign
  variant?: DocsTableCellVariant
}

function DocsTableCell({
  align = "start",
  variant = "subtle",
  className,
  children,
  ...props
}: DocsTableCellProps) {
  const childArray = React.Children.toArray(children)
  const solo =
    childArray.length === 1 && React.isValidElement(childArray[0])
  return (
    <td
      data-slot="docs-table-cell"
      data-component-item="docs-table-cell"
      data-folium-flow=""
      data-variant={variant}
      data-solo={solo ? "" : undefined}
      className={cn(
        cellBase,
        "relative *:first:mt-0 *:last:mb-0 data-numeric:tabular-nums data-solo:[&>a]:after:absolute data-solo:[&>a]:after:inset-0",
        variant === "strong"
          ? "text-(--alert-ink,var(--text-main-base))"
          : "text-(--alert-ink,var(--text-main-weak))",
        alignClass(align),
        className
      )}
      {...props}
    >
      {children}
    </td>
  )
}

type CopyContextValue = {
  copied: boolean
  failed: boolean
  labelId: string
}

const CopyContext = React.createContext<CopyContextValue | null>(null)

function useCopyContext() {
  const ctx = React.useContext(CopyContext)
  if (!ctx) throw new Error("Copy parts must be used inside DocsTableCopy")
  return ctx
}

function DocsTableCopyIcon({ children }: { children?: React.ReactNode }) {
  const { copied } = useCopyContext()
  return copied ? null : <>{children}</>
}

function DocsTableCopiedIcon({ children }: { children?: React.ReactNode }) {
  const { copied } = useCopyContext()
  return copied ? <>{children}</> : null
}

function DocsTableCopyLabel({ children }: { children?: React.ReactNode }) {
  const { labelId } = useCopyContext()
  return <span id={labelId}>{children}</span>
}

function DocsTableCopied({ children = "Copied" }: { children?: React.ReactNode }) {
  return <span>{children}</span>
}

function DocsTableCopyFailed({
  children = "Copy failed",
}: {
  children?: React.ReactNode
}) {
  return <span>{children}</span>
}

const copyControlTypes = [
  DocsTableCopyIcon,
  DocsTableCopiedIcon,
  DocsTableCopyLabel,
  DocsTableCopied,
  DocsTableCopyFailed,
]

export interface DocsTableCopyProps {
  text: string
  children?: React.ReactNode
  className?: string
}

function DocsTableCopy({ text, children, className }: DocsTableCopyProps) {
  const { setStatus } = React.useContext(TableStatusContext)
  const [copied, setCopied] = React.useState(false)
  const [failed, setFailed] = React.useState(false)
  const labelId = React.useId()
  const valueRef = React.useRef<HTMLSpanElement | null>(null)
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const valueChildren: React.ReactNode[] = []
  const iconChildren: React.ReactNode[] = []
  const hiddenChildren: React.ReactNode[] = []

  React.Children.forEach(children, (child) => {
    if (
      React.isValidElement(child) &&
      copyControlTypes.includes(child.type as typeof DocsTableCopyIcon)
    ) {
      if (
        child.type === DocsTableCopyIcon ||
        child.type === DocsTableCopiedIcon
      ) {
        iconChildren.push(child)
      } else {
        hiddenChildren.push(child)
      }
      return
    }
    valueChildren.push(child)
  })

  const handleCopy = async () => {
    if (!navigator.clipboard?.writeText) {
      setFailed(true)
      setStatus("Copy failed")
      return
    }
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setFailed(false)
      setStatus("Copied")
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
      setFailed(true)
      setStatus("Copy failed")
      const node = valueRef.current
      if (node) {
        const selection = window.getSelection()
        const range = document.createRange()
        range.selectNodeContents(node)
        selection?.removeAllRanges()
        selection?.addRange(range)
      }
    }
  }

  return (
    <CopyContext.Provider value={{ copied, failed, labelId }}>
      <span
        data-slot="docs-table-copy"
        data-component-item="docs-table-copy"
        className={cn(
          "flex h-lh min-w-0 items-center gap-1.5 print:h-auto",
          className
        )}
      >
        <span
          ref={valueRef}
          data-slot="docs-table-copy-value"
          data-component-item="docs-table-copy-value"
          dir="auto"
          className="min-w-0 flex-1 truncate text-(--alert-ink,var(--text-main-weak)) ltr:text-left rtl:text-right print:overflow-visible print:wrap-anywhere print:whitespace-normal"
        >
          {valueChildren}
        </span>
        <Button
          type="button"
          data-slot="docs-table-copy-button"
          data-component-item="docs-table-copy-button"
          aria-labelledby={labelId}
          variant="tertiary"
          size="small"
          shape="square"
          className="static shrink-0 print:hidden noscript:hidden [[data-solo]>[data-component-item=docs-table-copy]>&]:after:absolute [[data-solo]>[data-component-item=docs-table-copy]>&]:after:inset-0"
          iconLeft={iconChildren}
          onClick={handleCopy}
        />
        <span hidden>
          {hiddenChildren.length > 0 ? (
            hiddenChildren
          ) : (
            <span id={labelId}>Copy</span>
          )}
        </span>
      </span>
    </CopyContext.Provider>
  )
}

function DocsTablePagination({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="docs-table-pagination"
      data-component-item="docs-table-pagination"
      className={cn(
        "flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 text-14-regular text-(--alert-ink,var(--text-main-weak)) print:hidden",
        className
      )}
      {...props}
    />
  )
}

function DocsTablePaginationStatus({
  className,
  ...props
}: React.ComponentProps<"output">) {
  return (
    <output
      data-slot="docs-table-pagination-status"
      data-component-item="docs-table-pagination-status"
      aria-atomic="true"
      aria-live="polite"
      className={cn("min-w-0 wrap-anywhere tabular-nums", className)}
      {...props}
    />
  )
}

function DocsTablePaginationControls({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="docs-table-pagination-controls"
      data-component-item="docs-table-pagination-controls"
      className={cn("ms-auto -me-1 flex shrink-0 items-center gap-1", className)}
      {...props}
    />
  )
}

const pagerButtonClass =
  "flex size-6 shrink-0 cursor-interactive touch-manipulation items-center justify-center rounded-6 text-(--alert-ink,var(--icon-main-base)) outline-hidden transition-colors duration-150 ease-out select-none not-data-disabled:hover:bg-surface-hover-base not-data-disabled:hover:text-(--alert-ink,var(--text-main-strong)) focus-visible:shadow-weak-focus data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 forced-colors:data-disabled:text-[GrayText] [&_svg]:size-4 [&_svg]:shrink-0 rtl:[&_svg]:rotate-180"

function DocsTablePaginationPrevious({
  className,
  focusableWhenDisabled = true,
  ...props
}: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="docs-table-pagination-previous"
      data-component-item="docs-table-pagination-previous"
      focusableWhenDisabled={focusableWhenDisabled}
      className={cn(pagerButtonClass, className)}
      {...props}
    />
  )
}

function DocsTablePaginationNext({
  className,
  focusableWhenDisabled = true,
  ...props
}: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="docs-table-pagination-next"
      data-component-item="docs-table-pagination-next"
      focusableWhenDisabled={focusableWhenDisabled}
      className={cn(pagerButtonClass, className)}
      {...props}
    />
  )
}

function DocsTablePaginationPage({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="docs-table-pagination-page"
      data-component-item="docs-table-pagination-page"
      dir="ltr"
      className={cn("tabular-nums", className)}
      {...props}
    />
  )
}

const DocsTable = DocsTableRoot

const DocsTableNamespace = Object.assign(DocsTableRoot, {
  Root: DocsTableRoot,
  Content: DocsTableContent,
  Header: DocsTableHeader,
  HeaderCell: DocsTableHeaderCell,
  Body: DocsTableBody,
  Row: DocsTableRow,
  Cell: DocsTableCell,
  RowHeader: DocsTableRowHeader,
  Copy: DocsTableCopy,
  CopyLabel: DocsTableCopyLabel,
  CopyIcon: DocsTableCopyIcon,
  Copied: DocsTableCopied,
  CopiedIcon: DocsTableCopiedIcon,
  CopyFailed: DocsTableCopyFailed,
  Pagination: DocsTablePagination,
  PaginationControls: DocsTablePaginationControls,
  PaginationPrevious: DocsTablePaginationPrevious,
  PaginationPage: DocsTablePaginationPage,
  PaginationNext: DocsTablePaginationNext,
  PaginationStatus: DocsTablePaginationStatus,
})

export {
  DocsTableNamespace as DocsTable,
  DocsTableNamespace as Table,
  DocsTableBody,
  DocsTableCell,
  DocsTableContent,
  DocsTableCopied,
  DocsTableCopiedIcon,
  DocsTableCopy,
  DocsTableCopyFailed,
  DocsTableCopyIcon,
  DocsTableCopyLabel,
  DocsTableHeader,
  DocsTableHeaderCell,
  DocsTablePagination,
  DocsTablePaginationControls,
  DocsTablePaginationNext,
  DocsTablePaginationPage,
  DocsTablePaginationPrevious,
  DocsTablePaginationStatus,
  DocsTableRoot,
  DocsTableRow,
  DocsTableRowHeader,
}
