"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/cn"
import { Skeleton } from "@/components/ui/skeleton"

/* -------------------------------------------------------------------------- */
/* legacy static table                                                        */
/* -------------------------------------------------------------------------- */

function LegacyTable({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto rounded-xl border border-border bg-card"
    >
      <table
        data-slot="table"
        data-component="table"
        className={cn("w-full caption-bottom text-body", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b [&_tr]:border-border", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&>tr:hover]:bg-accent [&>tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t border-border bg-muted text-foreground [&>tr:last-child]:border-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-border transition-colors data-[state=selected]:bg-accent",
        className
      )}
      {...props}
    />
  )
}

const tableHeadVariants = cva("px-3 text-left align-middle", {
  variants: {
    variant: {
      column: "h-9 text-meta whitespace-nowrap text-muted-foreground",
      row: "h-auto py-2 text-body whitespace-normal text-foreground",
    },
  },
  defaultVariants: {
    variant: "column",
  },
})

export type TableHeadVariants = VariantProps<typeof tableHeadVariants>
export type TableHeadVariant = NonNullable<TableHeadVariants["variant"]>

export interface TableHeadProps
  extends React.ComponentProps<"th">,
    TableHeadVariants {}

function TableHead({ className, variant = "column", ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      data-variant={variant}
      className={cn(tableHeadVariants({ variant }), className)}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn("px-3 py-2 align-middle text-body text-foreground", className)}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-3 text-meta-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* data table                                                                 */
/* -------------------------------------------------------------------------- */

export type TableRowId = string | number

export type TableBadgeColor =
  | "default"
  | "gray"
  | "violet"
  | "sky"
  | "teal"
  | "plum"
  | "crimson"
  | "green"

export type TableSortDirection = "asc" | "desc"

export type TableSortItem = {
  id?: string
  columnId?: string
  direction: TableSortDirection
}

export type TableColumnKind =
  | "text"
  | "avatar"
  | "badge"
  | "copy"
  | "link"
  | "select"
  | "actions"
  | "custom"
  | "index"
  | "chevron"

export type TableColumnType = "string" | "number" | "date" | "dateTime"

export type TableColumn<Row = any> = {
  id: string
  label?: React.ReactNode
  kind?: TableColumnKind
  type?: TableColumnType
  defaultSize?: number | string | { min?: number | string; max?: number | string }
  minSize?: number
  maxSize?: number
  align?: "start" | "center" | "end"
  pinned?: "start" | "end"
  sortable?: boolean
  sortComparator?: (a: any, b: any, rowA: Row, rowB: Row) => number
  sortValueGetter?: (row: Row) => any
  empty?: React.ReactNode
  isEmpty?: (value: any, row: Row) => boolean
  cell?: (value: any, row: Row) => React.ReactNode
  // avatar
  avatar?: {
    image?: string | keyof Row
    seed?: string | keyof Row
  }
  // badge
  color?: TableBadgeColor | ((value: any, row: Row) => TableBadgeColor)
  icon?: React.ReactNode
  // copy / select / actions
  cellLabel?: (row: Row) => string
  options?: { label: React.ReactNode; value: string }[]
  placeholder?: string
  onValueChange?: (value: string | null, row: Row) => void
  alignItemWithTrigger?: boolean
  // link
  href?: (row: Row) => string | null | undefined
  external?: boolean
  render?: (row: Row) => React.ReactElement
  rowLink?: boolean
  // text date
  format?:
    | string
    | Intl.DateTimeFormatOptions
}

export interface TableRootProps<Row extends { id: TableRowId } = { id: TableRowId }> {
  columns: TableColumn<Row>[]
  rows: Row[]
  "aria-label"?: string
  "aria-labelledby"?: string
  empty?: React.ReactNode
  sortMode?: "none" | "single" | "multiple"
  defaultSort?: TableSortItem[]
  sort?: TableSortItem[]
  onSortChange?: (sort: TableSortItem[]) => void
  rowSelectionMode?: "none" | "single" | "multiple"
  selectionColumn?: boolean
  defaultSelectedRows?: TableRowId[]
  selectedRows?: TableRowId[]
  onSelectedRowsChange?: (ids: TableRowId[]) => void
  isRowSelectable?: (row: Row) => boolean
  rowSelectionOnClick?: "none" | "toggle" | "replace"
  pageSize?: number
  defaultPage?: number
  page?: number
  onPageChange?: (page: number) => void
  dataMode?: "client" | "server"
  rowCount?: number
  loading?: boolean
  loadingRows?: number
  getSubRows?: (row: Row) => Row[] | undefined
  defaultExpandedRows?: TableRowId[]
  expandedRows?: TableRowId[]
  onExpandedRowsChange?: (ids: TableRowId[]) => void
  onRowChange?: (row: Row, previous: Row) => void
  onRowClick?: (row: Row) => void
  hiddenColumns?: string[]
  className?: string
}

type FlatRow = { row: any; depth: number; expanded: boolean; expandable: boolean }

function humanizeId(id: string) {
  const spaced = id
    .replace(/[_-]+/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .trim()
  return spaced.charAt(0).toUpperCase() + spaced.slice(1)
}

function sortId(item: TableSortItem) {
  return item.columnId ?? item.id ?? ""
}

function parseDateValue(value: unknown): Date | undefined {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? undefined : value
  if (typeof value === "number") {
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? undefined : date
  }
  if (typeof value === "string" && value.trim() !== "") {
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? undefined : date
  }
  return undefined
}

function formatUtcDate(date: Date, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
    ...options,
  }).format(date)
}

function formatLocalDateTime(
  date: Date,
  format: string | Intl.DateTimeFormatOptions | undefined,
  mode: "date" | "dateTime"
) {
  if (format && typeof format === "object") {
    return new Intl.DateTimeFormat("en-US", format).format(date)
  }
  if (mode === "date") {
    return formatUtcDate(date)
  }
  if (format === "date") return formatUtcDate(date)
  if (format === "time") {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(date)
  }
  if (format === "relative") {
    if (typeof window === "undefined") return ""
    const diff = date.getTime() - Date.now()
    const abs = Math.abs(diff)
    const formatter = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" })
    if (abs < 60_000) {
      if (diff > 0) return "just now"
      return "just now"
    }
    if (abs < 3_600_000) return formatter.format(Math.round(diff / 60_000), "minute")
    if (abs < 86_400_000) return formatter.format(Math.round(diff / 3_600_000), "hour")
    if (abs < 604_800_000) return formatter.format(Math.round(diff / 86_400_000), "day")
    return new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date)
  }
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date)
}

function isEmptyValue(column: TableColumn<any>, value: any, row: any) {
  if (value === null || value === undefined || value === "") return true
  if (column.type === "date" || column.type === "dateTime") {
    const parsed = parseDateValue(value)
    if (!parsed) return true
    if (column.isEmpty) return column.isEmpty(parsed, row)
    return false
  }
  return column.isEmpty ? column.isEmpty(value, row) : false
}

function getSortValue(column: TableColumn<any>, row: any) {
  if (column.sortValueGetter) return column.sortValueGetter(row)
  const value = row[column.id]
  if (column.type === "date" || column.type === "dateTime") {
    return parseDateValue(value)
  }
  return value
}

function compareValues(a: any, b: any) {
  if (a === b) return 0
  if (a === null || a === undefined) return 1
  if (b === null || b === undefined) return -1
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  if (typeof a === "number" && typeof b === "number") return a - b
  if (typeof a === "boolean" && typeof b === "boolean") return Number(a) - Number(b)
  return String(a).localeCompare(String(b), undefined, {
    numeric: true,
    sensitivity: "base",
  })
}

const selectionTrack = "27px"

function columnTrack(
  column: TableColumn<any>,
  index: number,
  columns: TableColumn<any>[]
) {
  const kind = column.kind ?? "text"
  if (kind === "actions") return "60px"
  if (kind === "index") return "32px"
  if (kind === "chevron") {
    const isLast = index === columns.length - 1
    return isLast ? "48px" : "32px"
  }
  const size = column.defaultSize
  if (typeof size === "number") return `${size}px`
  if (typeof size === "string") {
    if (size.endsWith("fr")) {
      const min = column.minSize ?? 0
      const max = column.maxSize ? `${column.maxSize}px` : size
      return `minmax(${min}px, ${max})`
    }
    return size
  }
  if (size && typeof size === "object") {
    const min =
      typeof size.min === "number" ? `${size.min}px` : (size.min ?? "auto")
    const max =
      typeof size.max === "number" ? `${size.max}px` : (size.max ?? "1fr")
    return `minmax(${min}, ${max})`
  }
  if (kind === "select" || kind === "link" || kind === "avatar") {
    const min = column.minSize ?? 0
    const max = column.maxSize ? `${column.maxSize}px` : "1fr"
    return `minmax(${min}px, ${max})`
  }
  const min = column.minSize ?? 0
  const max = column.maxSize ? `${column.maxSize}px` : "1fr"
  return `minmax(${min}px, ${max})`
}

const cellBase =
  "relative min-w-0 py-2.5 ps-(--table-cell-gap-start) pe-(--table-cell-gap-end) outline-hidden [--table-cell-gap-end:0px] last:[--table-cell-gap-end:1rem] [--table-slot-end:0.5rem] after:pointer-events-none after:absolute after:inset-y-0 after:end-[calc(var(--table-cell-gap-end)-var(--table-slot-end))] last:[--table-slot-end:var(--table-cell-gap-end)] focus-visible:z-4 focus-visible:after:shadow-[inset_0_0_0_1px_var(--stroke-brand-focus),inset_0_0_0_2px_var(--stroke-brand-base)] [--table-slot-start:var(--table-cell-gap-start)] after:start-(--hairline) group-first/row:after:rounded-ss-[calc(var(--corner-box-10)-4px)] group-last/row:after:rounded-es-[calc(var(--corner-box-10)-4px)] group-first/row:after:top-(--hairline) group-last/row:after:bottom-(--hairline) last:after:end-(--hairline) group-first/row:last:after:rounded-se-[calc(var(--corner-box-10)-4px)] group-last/row:last:after:rounded-ee-[calc(var(--corner-box-10)-4px)] forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

const cellGapFirst =
  "[--table-cell-gap-start:0.75rem]"
const cellGapRest =
  "[--table-cell-gap-start:1rem] [--table-slot-start:0.5rem] after:start-[calc(var(--table-cell-gap-start)-var(--table-slot-start))]"

const headerCellBase =
  "group/header relative flex min-w-0 items-center ps-(--table-cell-gap-start) pe-(--table-cell-gap-end) outline-hidden [--table-cell-gap-end:0px] last:[--table-cell-gap-end:1rem] [--table-slot-end:0.5rem] after:pointer-events-none after:absolute after:inset-y-0 after:start-[calc(var(--table-cell-gap-start)-var(--table-slot-start))] after:end-[calc(var(--table-cell-gap-end)-var(--table-slot-end))] after:rounded-6 last:[--table-slot-end:var(--table-cell-gap-end)] focus-visible:z-4 focus-visible:after:shadow-[inset_0_0_0_1px_var(--stroke-brand-focus),inset_0_0_0_2px_var(--stroke-brand-base)] [--table-slot-start:var(--table-cell-gap-start)] forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

const rowClass =
  "group/row relative first:rounded-t-[calc(var(--corner-box-10)-4px)] last:rounded-b-[calc(var(--corner-box-10)-4px)] print:break-inside-avoid has-[[data-row-link]:hover]:bg-hover-base-surface-main-surface-0 not-last:after:pointer-events-none not-last:after:absolute not-last:after:inset-x-(--hairline) not-last:after:bottom-0 not-last:after:h-px not-last:after:origin-bottom not-last:after:scale-y-50 not-last:after:bg-stroke-main-base not-last:after:[print-color-adjust:exact] not-last:print:after:scale-y-100 forced-colors:not-last:after:bg-[CanvasText]"

const tableRootClass =
  "group/table isolate rounded-box-10 bg-surface-main-surface-sunken-1 p-1 text-15-regular text-text-main-base print:not-has-data-print-tall:break-inside-avoid before:absolute before:inset-x-1 before:top-[calc(var(--data-grid-header-height)+0.25rem)] before:bottom-[calc(0.25rem+var(--table-footer))] before:-z-1 before:rounded-[calc(var(--corner-box-10)-4px)] before:bg-surface-main-surface-0 after:pointer-events-none after:absolute after:inset-x-1 after:top-[calc(var(--data-grid-header-height)+0.25rem)] after:bottom-[calc(0.25rem+var(--table-footer))] after:z-3 after:rounded-[calc(var(--corner-box-10)-4px)] after:shadow-weak forced-colors:after:border"

const checkboxBoxClass =
  "static flex size-3.75 shrink-0 cursor-interactive touch-manipulation items-center justify-center rounded-check bg-surface-main-surface-1 p-px shadow-weak transition-colors duration-150 ease-out [print-color-adjust:exact] after:absolute after:inset-0 after:content-[''] motion-reduce:transition-none [:where([class~='group/row']):has([data-row-link])_&]:after:z-2 not-data-disabled:hover:bg-hover-base-strong-surface-main-surface-1 focus-visible:shadow-weak-focus focus-visible:outline-hidden data-checked:bg-surface-brand-base data-checked:shadow-weak-brand data-indeterminate:bg-surface-brand-base data-indeterminate:shadow-weak-brand forced-colors:border forced-colors:data-checked:bg-[Highlight] forced-colors:not-data-disabled:data-checked:hover:bg-[Highlight] forced-colors:data-indeterminate:bg-[Highlight] forced-colors:not-data-disabled:data-indeterminate:hover:bg-[Highlight] not-data-disabled:data-checked:hover:bg-hover-inverse-surface-brand-base not-data-disabled:data-indeterminate:hover:bg-hover-inverse-surface-brand-base data-checked:focus-visible:shadow-focus-ring data-indeterminate:focus-visible:shadow-focus-ring data-disabled:cursor-not-allowed data-disabled:opacity-50"

const buttonBaseClass =
  "inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0"

const iconButtonClass =
  "relative h-7 w-7 shrink-0 p-0 bg-surface-special-gray text-text-main-strong [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:hover:bg-hover-base-surface-special-gray data-active:bg-hover-base-surface-special-gray data-popup-open:bg-hover-base-surface-special-gray"

const checkboxIndicator = () => (
  <>
    <svg
      aria-hidden="true"
      fill="none"
      height="14"
      viewBox="0 0 13 14"
      width="13"
      className="shrink-0 in-data-indeterminate:hidden print:size-3.75"
    >
      <path
        d="M2.70831 8.09367L4.98331 10.4999L10.2916 4.08325"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className="size-4 shrink-0 not-in-data-indeterminate:hidden print:size-3.75"
    >
      <path
        d="M4.5 8H11.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  </>
)

const badgeColorClass: Record<TableBadgeColor, string> = {
  default: "bg-surface-special-gray text-text-special-gray",
  gray: "bg-surface-special-gray text-text-special-gray",
  violet: "bg-surface-special-violet text-text-special-violet",
  sky: "bg-surface-special-sky text-text-special-sky",
  teal:
    "bg-surface-special-teal text-text-special-teal [--spinner-arc:var(--text-special-teal)]",
  plum: "bg-surface-special-plum text-text-special-plum",
  crimson: "bg-surface-special-crimson text-text-special-crimson",
  green: "bg-surface-special-teal text-text-special-teal",
}

function SortIcon() {
  return (
    <svg
      aria-hidden="true"
      data-slot="table-header-cell-icon"
      data-component-item="table-header-cell-icon"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className="shrink-0 text-icon-main-weak group-data-[sort-direction=asc]/header:**:data-[direction=asc]:text-text-main-base group-data-[sort-direction=desc]/header:**:data-[direction=desc]:text-text-main-base forced-colors:group-data-[sort-direction=desc]/header:**:data-[direction=asc]:opacity-0 forced-colors:group-data-[sort-direction=asc]/header:**:data-[direction=desc]:opacity-0"
    >
      <g data-direction="desc">
        <path
          d="M2.16663 11L4.47974 13.3131C4.675 13.5084 4.99158 13.5084 5.18685 13.3131L7.49996 11"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M4.83337 12.6667L4.83337 2.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
      <g data-direction="asc">
        <path
          d="M8.5 4.99997L10.8131 2.68685C11.0084 2.49159 11.325 2.49159 11.5202 2.68685L13.8333 4.99997"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M11.1666 13.5L11.1666 3.16663"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  )
}

function TableCopyCell({
  value,
  label,
}: {
  value: string
  label: string
}) {
  const [copied, setCopied] = React.useState(false)
  const timeout = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current)
    },
    []
  )
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      if (timeout.current) clearTimeout(timeout.current)
      timeout.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <>
      <span className="min-w-0 truncate" dir="auto">
        {value}
      </span>
      <span aria-live="polite" className="sr-only select-none">
        {copied ? "Copied" : ""}
      </span>
      <button
        type="button"
        aria-label={label}
        data-component-item="table-copy-cell-button"
        data-variant="tertiary"
        tabIndex={-1}
        className={cn(
          buttonBaseClass,
          iconButtonClass,
          copied && "[&_svg]:text-icon-alert-success",
          "[:where([class~='group/row']):has([data-row-link])_&]:z-2"
        )}
        onClick={(event) => {
          event.stopPropagation()
          copy()
        }}
      >
        {copied ? (
          <svg
            aria-hidden="true"
            fill="none"
            height="16"
            viewBox="0 0 16 16"
            width="16"
          >
            <path
              d="M2.44444 8.44444L5.77778 11.7778L13.5556 4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            fill="none"
            height="16"
            viewBox="0 0 16 16"
            width="16"
          >
            <path
              d="M5.83335 3.16663H3.83335C3.46516 3.16663 3.16669 3.4651 3.16669 3.83329V13.5C3.16669 13.8681 3.46516 14.1666 3.83335 14.1666H12.1667C12.5349 14.1666 12.8334 13.8681 12.8334 13.5V3.83329C12.8334 3.4651 12.5349 3.16663 12.1667 3.16663H10.1667"
              stroke="currentColor"
              strokeLinecap="square"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
            <path
              d="M5.83331 2.50004C5.83331 2.13185 6.13179 1.83337 6.49998 1.83337H9.49998C9.86817 1.83337 10.1666 2.13185 10.1666 2.50004V4.16671C10.1666 4.5349 9.86817 4.83337 9.49998 4.83337H6.49998C6.13179 4.83337 5.83331 4.5349 5.83331 4.16671V2.50004Z"
              stroke="currentColor"
              strokeLinecap="square"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        )}
      </button>
    </>
  )
}

function TableSelectCell({
  column,
  row,
  value,
  onRowChange,
}: {
  column: TableColumn<any>
  row: any
  value: string | null
  onRowChange?: (row: any, previous: any) => void
}) {
  const options = column.options ?? []
  const label = column.label ?? humanizeId(column.id)
  return (
    <SelectPrimitive.Root
      items={options}
      value={value ?? null}
      onValueChange={(next) => {
        const nextValue = next === undefined ? null : (next as string | null)
        column.onValueChange?.(nextValue, row)
        onRowChange?.({ ...row, [column.id]: nextValue }, row)
      }}
    >
      <SelectPrimitive.Trigger
        data-component-item="table-select-cell-trigger"
        data-variant="ghost"
        aria-label={typeof label === "string" ? label : humanizeId(column.id)}
        tabIndex={-1}
        className={cn(
          buttonBaseClass,
          "static h-7 max-w-full p-1 text-15-regular text-text-main-base [&_svg]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong before:absolute before:inset-0 [&>span]:px-0 [:where([class~='group/row']):has([data-row-link])_&]:before:z-2"
        )}
      >
        <span className="px-1" data-component-item="button-label">
          <SelectPrimitive.Value
            data-component-item="select-value"
            dir="auto"
            className="min-w-0 flex-1 truncate px-0.5 data-placeholder:text-text-main-weak ltr:text-left rtl:text-right"
          >
            {(current: any) => {
              if (current === null || current === undefined) {
                return column.placeholder ?? ""
              }
              const match = options.find((option) => option.value === current)
              return match ? match.label : String(current)
            }}
          </SelectPrimitive.Value>
        </span>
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
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal data-slot="table-select-cell-portal">
        <SelectPrimitive.Positioner
          data-component-item="table-select-cell-positioner"
          side="bottom"
          sideOffset={4}
          align="start"
          className="isolate z-50"
        >
          <SelectPrimitive.Popup
            data-component-item="table-select-cell-popup"
            className="z-50 flex max-h-(--available-height) min-w-36 origin-(--transform-origin) flex-col overflow-y-auto rounded-8 bg-surface-main-surface-3 p-1 text-14-regular text-text-main-strong shadow-base outline-hidden"
          >
            {options.map((option) => (
              <SelectPrimitive.Item
                key={option.value}
                value={option.value}
                className="relative flex h-8 cursor-default items-center gap-2 rounded-4 px-2 text-14-regular outline-hidden select-none data-highlighted:bg-surface-hover-base data-selected:font-medium"
              >
                <SelectPrimitive.ItemText>
                  {option.label}
                </SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator className="ms-auto">
                  <svg
                    aria-hidden="true"
                    fill="none"
                    height="16"
                    viewBox="0 0 16 16"
                    width="16"
                  >
                    <path
                      d="M2.44 8.44L5.78 11.78L13.56 4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}

function TableActionsCell({
  column,
  row,
}: {
  column: TableColumn<any>
  row: any
}) {
  const items = column.cell?.(undefined, row)
  if (items === null || items === undefined) return null
  return (
    <MenuPrimitive.Root>
      <MenuPrimitive.Trigger
        data-component-item="table-action-cell-trigger"
        data-variant="ghost"
        aria-label={
          column.cellLabel?.(row) ??
          (typeof column.label === "string" ? column.label : "Actions")
        }
        tabIndex={-1}
        className={cn(
          buttonBaseClass,
          "h-7 w-7 p-0 text-text-main-base [&_svg]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong static before:absolute before:inset-0 [:where([class~='group/row']):has([data-row-link])_&]:before:z-2"
        )}
      >
        <svg
          aria-hidden="true"
          fill="none"
          height="16"
          viewBox="0 0 16 16"
          width="16"
        >
          <path
            d="M8.00004 8.66659C8.36823 8.66659 8.66671 8.36811 8.66671 7.99992C8.66671 7.63173 8.36823 7.33325 8.00004 7.33325C7.63185 7.33325 7.33337 7.63173 7.33337 7.99992C7.33337 8.36811 7.63185 8.66659 8.00004 8.66659Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
          <path
            d="M13.5 8.66659C13.8682 8.66659 14.1667 8.36811 14.1667 7.99992C14.1667 7.63173 13.8682 7.33325 13.5 7.33325C13.1319 7.33325 12.8334 7.63173 12.8334 7.99992C12.8334 8.36811 13.1319 8.66659 13.5 8.66659Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
          <path
            d="M2.50004 8.66659C2.86823 8.66659 3.16671 8.36811 3.16671 7.99992C3.16671 7.63173 2.86823 7.33325 2.50004 7.33325C2.13185 7.33325 1.83337 7.63173 1.83337 7.99992C1.83337 8.36811 2.13185 8.66659 2.50004 8.66659Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      </MenuPrimitive.Trigger>
      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner
          data-component-item="table-action-cell-positioner"
          side="bottom"
          sideOffset={4}
          align="end"
          className="isolate z-50"
        >
          <MenuPrimitive.Popup
            data-component-item="table-action-cell-popup"
            className="z-50 flex max-h-(--available-height) min-w-40 origin-(--transform-origin) flex-col overflow-y-auto rounded-8 bg-surface-main-surface-3 p-1 text-14-regular text-text-main-strong shadow-base outline-hidden"
          >
            {items}
          </MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  )
}

function renderCellContent({
  column,
  row,
  value,
  indexNumber,
  onRowChange,
  clickableRow,
  pageStart,
  displayIndex,
}: {
  column: TableColumn<any>
  row: any
  value: any
  indexNumber: number
  onRowChange?: (row: any, previous: any) => void
  clickableRow: boolean
  pageStart: number
  displayIndex: number
}) {
  const kind = column.kind ?? "text"
  if (kind === "index") {
    return (
      <span className="block tabular-nums" dir="auto">
        {pageStart + displayIndex + 1}
      </span>
    )
  }
  if (kind === "chevron") {
    if (!clickableRow) return null
    return (
      <svg
        aria-hidden="true"
        data-slot="table-chevron-cell-icon"
        data-component-item="table-chevron-cell-icon"
        fill="none"
        height="16"
        viewBox="0 0 16 16"
        width="16"
        className="shrink-0 text-icon-main-weak group-hover/row:text-icon-main-base"
      >
        <path
          d="M6 2.66666L10.8619 7.52857C11.1223 7.78892 11.1223 8.21103 10.8619 8.47138L6 13.3333"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    )
  }
  if (kind === "actions") {
    return <TableActionsCell column={column} row={row} />
  }
  if (kind === "custom") {
    return column.cell?.(value, row) ?? null
  }
  if (kind === "select") {
    return (
      <TableSelectCell
        column={column}
        row={row}
        value={value === undefined ? null : value}
        onRowChange={onRowChange}
      />
    )
  }
  if (kind === "link") {
    if (isEmptyValue(column, value, row)) {
      return (
        <span data-component-item="table-empty-value" className="text-text-main-weak">
          <span aria-hidden="true">{column.empty ?? "—"}</span>
          <span className="sr-only">Empty</span>
        </span>
      )
    }
    const href = column.href?.(row) ?? undefined
    if (href === null || href === undefined) {
      return <span className="block truncate">{String(value)}</span>
    }
    const content = column.cell
      ? column.cell(value, row)
      : String(value)
    const linkClass =
      "relative block truncate text-text-main-strong underline decoration-stroke-main-base underline-offset-2 hover:text-text-main-base"
    if (column.render) {
      const element = column.render(row)
      return React.cloneElement(element as React.ReactElement<any>, {
        "data-component-item": "table-row-link",
        "data-row-link": "",
        href,
        className: cn(linkClass, (element.props as any).className),
      }, content)
    }
    if (column.rowLink) {
      return (
        <a
          data-component-item="table-row-link"
          data-row-link=""
          href={href}
          target={column.external ? "_blank" : undefined}
          rel={column.external ? "noreferrer" : undefined}
          className={cn(
            "relative block truncate text-text-main-strong",
            "after:absolute after:inset-x-0 after:-inset-y-2 after:content-['']"
          )}
        >
          {content}
        </a>
      )
    }
    return (
      <a
        href={href}
        target={column.external ? "_blank" : undefined}
        rel={column.external ? "noreferrer" : undefined}
        className={linkClass}
      >
        {content}
      </a>
    )
  }
  if (kind === "copy") {
    if (isEmptyValue(column, value, row)) {
      return (
        <span data-component-item="table-empty-value" className="text-text-main-weak">
          <span aria-hidden="true">{column.empty ?? "—"}</span>
          <span className="sr-only">Empty</span>
        </span>
      )
    }
    return (
      <TableCopyCell
        value={String(value)}
        label={column.cellLabel?.(row) ?? `Copy ${String(value)}`}
      />
    )
  }
  if (kind === "avatar") {
    if (isEmptyValue(column, value, row)) {
      return (
        <span data-component-item="table-empty-value" className="text-text-main-weak">
          <span aria-hidden="true">{column.empty ?? "—"}</span>
          <span className="sr-only">Empty</span>
        </span>
      )
    }
    const text = String(value)
    const imageKey = column.avatar?.image
    const imageValue =
      typeof imageKey === "string" && imageKey in row ? row[imageKey] : undefined
    const initial = text.trim().charAt(0).toUpperCase()
    const body = column.cell ? column.cell(value, row) : text
    return (
      <span className="block truncate ltr:text-left rtl:text-right" dir="auto">
        <span
          data-slot="avatar"
          data-component-item="avatar"
          className="relative me-4 mt-0.75 inline-flex size-4.5 shrink-0 items-center justify-center overflow-hidden rounded-3 border border-stroke-main-base bg-surface-main-surface-sunken-1 text-center text-[0.625rem]/5 text-icon-main-base align-top select-none [print-color-adjust:exact] forced-colors:border-[CanvasText]"
        >
          {typeof imageValue === "string" && imageValue ? (
            <img
              src={imageValue}
              alt=""
              className="size-full object-cover"
            />
          ) : (
            <span
              data-slot="avatar-fallback"
              data-component-item="avatar-fallback"
              data-fallback=""
              className="relative flex size-full items-center justify-center"
            >
              {initial}
            </span>
          )}
        </span>
        {body}
      </span>
    )
  }
  if (kind === "badge") {
    if (isEmptyValue(column, value, row)) {
      return (
        <span data-component-item="table-empty-value" className="text-text-main-weak">
          <span aria-hidden="true">{column.empty ?? "—"}</span>
          <span className="sr-only">Empty</span>
        </span>
      )
    }
    const color =
      typeof column.color === "function"
        ? column.color(value, row)
        : (column.color ?? "default")
    return (
      <span
        data-slot="badge"
        data-component-item="badge"
        data-folium-inline=""
        className={cn(
          "inline-block w-fit max-w-full items-center justify-center rounded-4 px-1 py-px align-middle text-13-bold whitespace-nowrap [print-color-adjust:exact] forced-colors:border",
          badgeColorClass[color] ?? badgeColorClass.default
        )}
      >
        <span
          data-component-item="badge-label"
          dir="auto"
          className="truncate px-0.5 [&>svg]:me-1 [&>svg]:inline-block [&>svg]:size-4 [&>svg]:align-[-0.1875em]"
        >
          {column.cell ? column.cell(value, row) : String(value)}
        </span>
      </span>
    )
  }

  // text (and date / dateTime)
  if (isEmptyValue(column, value, row)) {
    return (
      <span data-component-item="table-empty-value" className="text-text-main-weak">
        <span aria-hidden="true">{column.empty ?? "—"}</span>
        <span className="sr-only">Empty</span>
      </span>
    )
  }
  if (column.type === "date" || column.type === "dateTime") {
    const date = parseDateValue(value)
    if (!date) {
      return (
        <span data-component-item="table-empty-value" className="text-text-main-weak">
          <span aria-hidden="true">{column.empty ?? "—"}</span>
          <span className="sr-only">Empty</span>
        </span>
      )
    }
    const isDate = column.type === "date"
    const text = isDate
      ? formatUtcDate(
          date,
          column.format && typeof column.format === "object"
            ? column.format
            : undefined
        )
      : formatLocalDateTime(
          date,
          column.format,
          "dateTime"
        )
    return (
      <span
        className={cn(
          "block truncate tabular-nums",
          column.align === "end"
            ? "ltr:text-right rtl:text-left"
            : "ltr:text-left rtl:text-right"
        )}
        dir="auto"
      >
        <time
          dateTime={
            isDate
              ? date.toISOString().slice(0, 10)
              : date.toISOString()
          }
          title={date.toUTCString()}
        >
          {column.cell ? column.cell(date, row) : text}
        </time>
      </span>
    )
  }
  const text = column.cell ? column.cell(value, row) : String(value)
  return (
    <span
      className={cn(
        "block truncate",
        column.align === "end"
          ? "ltr:text-right rtl:text-left"
          : column.align === "center"
            ? "text-center"
            : "ltr:text-left rtl:text-right"
      )}
      dir="auto"
    >
      {text}
    </span>
  )
}

function DataTable<Row extends { id: TableRowId }>({
  columns,
  rows,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  empty,
  sortMode = "none",
  defaultSort,
  sort: sortProp,
  onSortChange,
  rowSelectionMode = "none",
  selectionColumn = true,
  defaultSelectedRows,
  selectedRows: selectedRowsProp,
  onSelectedRowsChange,
  isRowSelectable,
  rowSelectionOnClick = "none",
  pageSize,
  defaultPage = 0,
  page: pageProp,
  onPageChange,
  dataMode = "client",
  rowCount: rowCountProp,
  loading = false,
  loadingRows,
  getSubRows,
  defaultExpandedRows,
  expandedRows: expandedRowsProp,
  onExpandedRowsChange,
  onRowChange,
  onRowClick,
  hiddenColumns,
  className,
}: TableRootProps<Row>) {
  const [internalSort, setInternalSort] = React.useState<TableSortItem[]>(
    () => defaultSort ?? []
  )
  const sort = sortProp ?? internalSort
  const [internalSelected, setInternalSelected] = React.useState<TableRowId[]>(
    () => defaultSelectedRows ?? []
  )
  const selectedRows = selectedRowsProp ?? internalSelected
  const [internalPage, setInternalPage] = React.useState(defaultPage)
  const page = pageProp ?? internalPage
  const [internalExpanded, setInternalExpanded] = React.useState<TableRowId[]>(
    () => defaultExpandedRows ?? []
  )
  const expandedRows = expandedRowsProp ?? internalExpanded

  const visibleColumns = React.useMemo(
    () =>
      columns.filter(
        (column) => !hiddenColumns?.includes(column.id)
      ),
    [columns, hiddenColumns]
  )
  const hasSelectionColumn =
    rowSelectionMode !== "none" && selectionColumn !== false
  const rowLinkColumn = visibleColumns.find((column) => column.rowLink)
  const hasRowLink = Boolean(rowLinkColumn)

  const setSort = (next: TableSortItem[]) => {
    if (sortProp === undefined) setInternalSort(next)
    onSortChange?.(next)
  }
  const setSelection = (next: TableRowId[]) => {
    if (selectedRowsProp === undefined) setInternalSelected(next)
    onSelectedRowsChange?.(next)
  }
  const setPage = (next: number) => {
    if (pageProp === undefined) setInternalPage(next)
    onPageChange?.(next)
  }
  const setExpanded = (next: TableRowId[]) => {
    if (expandedRowsProp === undefined) setInternalExpanded(next)
    onExpandedRowsChange?.(next)
  }

  const sortedRows = React.useMemo(() => {
    if (sortMode === "none" || sort.length === 0 || dataMode === "server") {
      return rows
    }
    const activeSort = sort
      .map((entry) => {
        const id = sortId(entry)
        const column = visibleColumns.find((col) => col.id === id)
        return column ? { column, direction: entry.direction } : null
      })
      .filter(Boolean) as { column: TableColumn<Row>; direction: TableSortDirection }[]
    if (activeSort.length === 0) return rows
    return [...rows].sort((rowA, rowB) => {
      for (const { column, direction } of activeSort) {
        let result: number
        if (column.sortComparator) {
          result = column.sortComparator(
            getSortValue(column, rowA),
            getSortValue(column, rowB),
            rowA,
            rowB
          )
        } else {
          result = compareValues(
            getSortValue(column, rowA),
            getSortValue(column, rowB)
          )
        }
        if (result !== 0) return direction === "asc" ? result : -result
      }
      return 0
    })
  }, [rows, sort, sortMode, visibleColumns, dataMode])

  const totalRows =
    dataMode === "server"
      ? rowCountProp ?? rows.length
      : sortedRows.length
  const pages =
    pageSize && pageSize > 0
      ? Math.max(1, Math.ceil((totalRows < 0 ? 0 : totalRows) / pageSize))
      : 1
  const currentPage = Math.min(Math.max(0, page), pages - 1)
  const pageRows =
    pageSize && dataMode !== "server"
      ? sortedRows.slice(currentPage * pageSize, (currentPage + 1) * pageSize)
      : sortedRows

  const flattenedRows = React.useMemo<FlatRow[]>(() => {
    if (!getSubRows) {
      return pageRows.map((row) => ({
        row,
        depth: 0,
        expanded: false,
        expandable: false,
      }))
    }
    const result: FlatRow[] = []
    const visit = (row: Row, depth: number) => {
      const children = getSubRows(row)
      const expandable = Boolean(children && children.length > 0)
      const expanded = expandedRows.includes(row.id)
      result.push({ row, depth, expanded, expandable })
      if (expandable && expanded) {
        children!.forEach((child) => visit(child, depth + 1))
      }
    }
    pageRows.forEach((row) => visit(row, 0))
    return result
  }, [pageRows, getSubRows, expandedRows])

  const displayRows: FlatRow[] =
    loading && rows.length === 0
      ? Array.from({ length: loadingRows ?? pageSize ?? 4 }, (_, index) => ({
          row: { id: `skeleton-${index}` } as Row,
          depth: 0,
          expanded: false,
          expandable: false,
        }))
      : flattenedRows

  const selectableRows = loading
    ? []
    : displayRows.filter(({ row }) => !isRowSelectable || isRowSelectable(row))
  const allSelected =
    selectableRows.length > 0 &&
    selectableRows.every(({ row }) => selectedRows.includes(row.id))
  const someSelected = selectableRows.some(({ row }) =>
    selectedRows.includes(row.id)
  )
  const headerIndeterminate = someSelected && !allSelected

  const toggleAll = () => {
    if (allSelected) {
      setSelection(
        selectedRows.filter(
          (id) => !selectableRows.some(({ row }) => row.id === id)
        )
      )
    } else {
      setSelection(
        Array.from(
          new Set([...selectedRows, ...selectableRows.map(({ row }) => row.id)])
        )
      )
    }
  }

  const toggleRow = (id: TableRowId) => {
    const isSelected = selectedRows.includes(id)
    if (rowSelectionMode === "single") {
      setSelection(isSelected ? [] : [id])
    } else {
      setSelection(
        isSelected
          ? selectedRows.filter((item) => item !== id)
          : [...selectedRows, id]
      )
    }
  }

  const toggleSort = (column: TableColumn<Row>, additive: boolean) => {
    const id = column.id
    const existing = sort.find((item) => sortId(item) === id)
    let nextDirection: TableSortDirection | null = null
    if (!existing) nextDirection = "asc"
    else if (existing.direction === "asc") nextDirection = "desc"
    else nextDirection = null

    let next = sort.filter((item) => sortId(item) !== id)
    if (sortMode === "single") next = []
    if (nextDirection) next = [...next, { columnId: id, direction: nextDirection }]
    if (!additive && sortMode === "multiple") {
      // keep other columns when shift-add; otherwise replace only this column
    }
    setSort(next)
  }

  const gridTemplateColumns = [
    ...(hasSelectionColumn ? [selectionTrack] : []),
    ...visibleColumns.map((column, index) =>
      columnTrack(column, index, visibleColumns)
    ),
  ].join(" ")

  const columnCount = visibleColumns.length + (hasSelectionColumn ? 1 : 0)
  const isTree = Boolean(getSubRows)
  const pageStart = pageSize && dataMode !== "server" ? currentPage * pageSize : 0

  const renderSkeleton = () => (
    <Skeleton
      data-slot="skeleton"
      className="h-4 w-3/4 rounded-3 bg-surface-main-surface-2"
    />
  )

  const gridRef = React.useRef<HTMLDivElement | null>(null)
  const [activeCell, setActiveCell] = React.useState<{
    row: number
    col: number
  } | null>(null)

  const focusCell = (row: number, col: number) => {
    const grid = gridRef.current
    if (!grid) return
    const cell = grid.querySelector<HTMLElement>(
      `[data-grid-cell][data-grid-row="${row}"][data-grid-col="${col}"]`
    )
    if (cell) {
      cell.focus()
      setActiveCell({ row, col })
    }
  }

  const handleGridKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    const cell = target.closest<HTMLElement>("[data-grid-cell]")
    if (!cell) return
    const row = Number(cell.getAttribute("data-grid-row") ?? "0")
    const col = Number(cell.getAttribute("data-grid-col") ?? "0")
    const maxCol = columnCount - 1
    const maxRow = displayRows.length
    if (event.key === "ArrowRight") {
      event.preventDefault()
      focusCell(row, Math.min(maxCol, col + 1))
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      focusCell(row, Math.max(0, col - 1))
    } else if (event.key === "ArrowDown") {
      event.preventDefault()
      focusCell(Math.min(maxRow, row + 1), col)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      focusCell(Math.max(0, row - 1), col)
    } else if (event.key === "Home") {
      event.preventDefault()
      focusCell(event.metaKey ? 0 : row, 0)
    } else if (event.key === "End") {
      event.preventDefault()
      focusCell(event.metaKey ? maxRow : row, maxCol)
    } else if (event.key === "PageUp") {
      event.preventDefault()
      focusCell(Math.max(0, row - 10), col)
    } else if (event.key === "PageDown") {
      event.preventDefault()
      focusCell(Math.min(maxRow, row + 10), col)
    } else if (loading) {
      return
    } else if (event.key === "Escape") {
      setSelection([])
    } else if (event.key.toLowerCase() === "a" && event.metaKey && rowSelectionMode === "multiple") {
      event.preventDefault()
      setSelection(selectableRows.map(({ row: item }) => item.id))
    } else if (row > 0) {
      const flat = displayRows[row - 1]
      if (!flat) return
      if (event.key === " " && rowSelectionMode !== "none") {
        event.preventDefault()
        if (!isRowSelectable || isRowSelectable(flat.row)) {
          toggleRow(flat.row.id)
        }
      } else if (event.key === "Enter") {
        event.preventDefault()
        if (flat.expandable) {
          toggleExpandedRow(flat.row.id)
        } else {
          onRowClick?.(flat.row)
        }
      }
    }
  }

  function toggleExpandedRow(id: TableRowId) {
    const isExpanded = expandedRows.includes(id)
    setExpanded(
      isExpanded
        ? expandedRows.filter((item) => item !== id)
        : [...expandedRows, id]
    )
  }

  const rowCountAria = displayRows.length + 1

  return (
    <div
      data-slot="table"
      data-component="table"
      data-component-item="table"
      data-scrollbar-type="overlay"
      className={cn(tableRootClass, className)}
      style={
        {
          position: "relative",
          "--data-grid-scrollbar-size": "16px",
          "--data-grid-header-height": "36px",
          "--table-footer": pageSize ? "2.125rem" : "0px",
          "--table-pinned-start": "0px",
          "--table-pinned-end": "0px",
        } as React.CSSProperties
      }
    >
      <div
        data-slot="table-viewport"
        data-component-item="table-viewport"
        data-scrollbar-type="overlay"
        role="presentation"
        className="scroll-ps-(--table-pinned-start) scroll-pe-(--table-pinned-end) overflow-x-auto overflow-y-hidden! overscroll-x-none print:data-print-columns:*:data-[component-item=table-grid]:grid-cols-(--table-print-columns)! internal-base-ui-mosaic-viewport base-ui-disable-scrollbar [&::-webkit-scrollbar]:hidden"
      >
        <div
          ref={gridRef}
          role={isTree ? "treegrid" : "grid"}
          data-slot="table-grid"
          data-component-item="table-grid"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-colcount={columnCount}
          aria-rowcount={rowCountAria}
          aria-multiselectable={rowSelectionMode === "multiple" ? true : undefined}
          aria-busy={loading || undefined}
          tabIndex={-1}
          className="in-data-[scrollbar-type=classic]:pb-0!"
          style={{
            width: "100%",
            minWidth: "100%",
            position: "relative",
            boxSizing: "content-box",
            display: "grid",
            gridTemplateColumns,
            gridAutoRows: "max-content",
          }}
          onKeyDown={handleGridKeyDown}
        >
          {loading ? (
            <span role="status" className="sr-only">
              Loading
            </span>
          ) : null}
          <div
            data-slot="table-header"
            data-component-item="table-header"
            role="rowgroup"
            className="z-2 pb-1 has-[[data-column-id]:focus-visible]:z-4"
            style={{
              position: "sticky",
              top: 0,
              display: "grid",
              gridTemplateColumns: "subgrid",
              gridColumn: "1 / -1",
              gridRow: 1,
              gridAutoRows: "max-content",
            }}
          >
            <div
              role="presentation"
              style={{
                display: "grid",
                gridTemplateColumns: "subgrid",
                gridColumn: "1 / -1",
                gridAutoRows: "max-content",
                overflow: "clip",
              }}
            >
              <div
                data-slot="table-header-row"
                data-component-item="table-header-row"
                role="row"
                aria-rowindex={1}
                className="h-8!"
              style={{
                display: "grid",
                gridTemplateColumns: "subgrid",
                gridColumn: "1 / -1",
                boxSizing: "border-box",
                height: "var(--data-grid-row-height)",
                "--data-grid-row-height": "36px",
              } as React.CSSProperties}
            >
              {hasSelectionColumn ? (
                <div
                  data-component-item="table-checkbox-header-cell"
                  role="columnheader"
                  aria-colindex={1}
                  data-column-id="selection"
                  data-column-index={0}
                  tabIndex={activeCell == null ? 0 : -1}
                  data-grid-cell
                  data-grid-row="0"
                  data-grid-col="0"
                  className={cn(headerCellBase, cellGapFirst)}
                  style={{ boxSizing: "border-box", gridRow: 1, gridColumn: 1 }}
                  onFocus={() => setActiveCell({ row: 0, col: 0 })}
                >
                  <span
                    className="min-w-0 truncate sr-only select-none"
                    dir="auto"
                    role="presentation"
                  >
                    Select
                  </span>
                  <button
                    type="button"
                    role="checkbox"
                    aria-label="Select all rows"
                    disabled={loading}
                    data-disabled={loading ? "" : undefined}
                    aria-checked={
                      headerIndeterminate ? "mixed" : allSelected
                    }
                    data-component-item="table-checkbox-header-cell-box"
                    style={{ position: "relative", left: 0, top: 0.5 }}
                    data-checked={allSelected ? "" : undefined}
                    data-indeterminate={headerIndeterminate ? "" : undefined}
                    data-unchecked={!allSelected && !headerIndeterminate ? "" : undefined}
                    tabIndex={-1}
                    className={checkboxBoxClass}
                    onClick={(event) => {
                      event.stopPropagation()
                      toggleAll()
                    }}
                  >
                    {allSelected || headerIndeterminate ? (
                      <span
                        aria-hidden="true"
                        data-component-item="table-checkbox-header-cell-indicator"
                        data-checked={allSelected ? "" : undefined}
                        data-indeterminate={headerIndeterminate ? "" : undefined}
                        className="flex size-full items-center justify-center text-text-main-on-brand forced-colors:text-[HighlightText]"
                      >
                        {checkboxIndicator()}
                      </span>
                    ) : null}
                  </button>
                </div>
              ) : null}
              {visibleColumns.map((column, columnIndex) => {
                const kind = column.kind ?? "text"
                const displayIndex = hasSelectionColumn ? columnIndex + 1 : columnIndex
                const gridCol = displayIndex + 1
                const activeSort = sort.find((item) => sortId(item) === column.id)
                const sortable =
                  sortMode !== "none" &&
                  column.sortable !== false &&
                  kind !== "index" &&
                  kind !== "chevron" &&
                  kind !== "actions"
                const isIndex = kind === "index"
                const isChevron = kind === "chevron"
                const isActions = kind === "actions"
                const isEndAligned =
                  column.align === "end" ||
                  column.type === "number" ||
                  kind === "actions" ||
                  kind === "index"
                const label =
                  column.label ??
                  (isIndex
                    ? "Row number"
                    : isChevron
                      ? "Open"
                      : humanizeId(column.id))
                const hiddenLabel = isIndex || isChevron || isActions
                return (
                  <div
                    key={column.id}
                    data-component-item="table-header-cell"
                    role="columnheader"
                    aria-colindex={displayIndex + 1}
                    aria-label={
                      isIndex
                        ? typeof label === "string"
                          ? label
                          : "Row number"
                        : undefined
                    }
                    data-column-id={column.id}
                    data-column-index={displayIndex}
                    data-type={
                      column.type === "number"
                        ? "number"
                        : column.type === "date" || column.type === "dateTime"
                          ? column.type
                          : undefined
                    }
                    data-sort-direction={activeSort?.direction}
                    tabIndex={activeCell == null && !hasSelectionColumn && columnIndex === 0 ? 0 : -1}
                    data-grid-cell
                    data-grid-row="0"
                    data-grid-col={displayIndex}
                    className={cn(
                      headerCellBase,
                      columnIndex === 0 && !hasSelectionColumn
                        ? cellGapFirst
                        : cellGapRest,
                      isEndAligned && "justify-end text-end",
                      sortable &&
                        "cursor-interactive gap-1 select-none hover:text-hover-inverse-text-main-base",
                      kind === "avatar" &&
                        "ps-[calc(var(--table-cell-gap-start)+2.125rem)]",
                      isEndAligned && "flex-row-reverse"
                    )}
                    style={{
                      boxSizing: "border-box",
                      gridRow: 1,
                      gridColumn: gridCol,
                    }}
                    onClick={
                      sortable
                        ? (event) =>
                            toggleSort(column, event.shiftKey)
                        : undefined
                    }
                    onFocus={() => setActiveCell({ row: 0, col: displayIndex })}
                  >
                    <span
                      data-slot="table-header-label"
                      data-component-item="table-header-label"
                      dir="auto"
                      role="presentation"
                      className={cn(
                        "min-w-0 truncate",
                        hiddenLabel && "sr-only select-none"
                      )}
                    >
                      {label}
                    </span>
                    {sortable ? <SortIcon /> : null}
                  </div>
                )
              })}
            </div>
            </div>
          </div>

          <div
            role="presentation"
            style={{ height: 0, gridColumn: "1 / -1" }}
          />

          <div
            data-slot="table-body"
            data-component-item="table-body"
            role="rowgroup"
            className="relative"
            style={{
              display: "grid",
              gridTemplateColumns: "subgrid",
              gridColumn: "1 / -1",
              gridAutoRows: "max-content",
            }}
          >
            <div
              role="presentation"
              style={{
                display: "grid",
                gridTemplateColumns: "subgrid",
                gridColumn: "1 / -1",
                gridAutoRows: "max-content",
              }}
            >
              <div
                role="presentation"
                style={{
                  display: "grid",
                  gridTemplateColumns: "subgrid",
                  gridColumn: "1 / -1",
                  gridAutoRows: "max-content",
                  overflow: "clip",
                }}
              >
                {displayRows.map(({ row, depth, expanded, expandable }, rowIndex) => {
              const rowId = row.id
              const isSelectable =
                rowSelectionMode !== "none" &&
                (!isRowSelectable || isRowSelectable(row))
              const isSelected =
                rowSelectionMode !== "none" && selectedRows.includes(rowId)
              const rowClickable = Boolean(onRowClick) || hasRowLink
              const rowLinkHref = rowLinkColumn?.href?.(row)
              const rowLinkActive =
                hasRowLink && rowLinkHref !== null && rowLinkHref !== undefined
              const isEven = rowIndex % 2 === 0
              const skeletonRow = loading && rows.length === 0
              return (
                <div
                  key={String(rowId)}
                  role="row"
                  data-component-item="table-row"
                  data-slot="table-row"
                  aria-rowindex={rowIndex + 2}
                  aria-selected={isSelectable ? isSelected : undefined}
                  data-id={String(rowId)}
                  data-row-id={String(rowId)}
                  data-row-index={rowIndex}
                  data-even={isEven ? "" : undefined}
                  data-odd={!isEven ? "" : undefined}
                  data-selected={isSelected ? "" : undefined}
                  data-selectable={isSelectable ? "" : undefined}
                  data-depth={isTree ? depth : undefined}
                  data-open={isTree && expanded ? "" : undefined}
                  data-loading={loading || undefined}
                  className={rowClass}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "subgrid",
                    gridColumn: "1 / -1",
                    boxSizing: "border-box",
                    height: "var(--data-grid-row-height)",
                    "--data-grid-row-height": "44px",
                  } as React.CSSProperties}
                  onClick={(event) => {
                    const target = event.target as HTMLElement
                    if (
                      target.closest(
                        "button,a,input,[role='combobox'],[role='menuitem'],[data-component-item='table-copy-cell-button']"
                      )
                    ) {
                      return
                    }
                    if (rowSelectionOnClick !== "none" && isSelectable) {
                      if (rowSelectionOnClick === "replace") {
                        setSelection([rowId])
                      } else {
                        toggleRow(rowId)
                      }
                    }
                    if (expandable) {
                      toggleExpandedRow(rowId)
                    } else if (!isTree || depth === 0 || true) {
                      onRowClick?.(row)
                    }
                  }}
                >
                  {hasSelectionColumn ? (
                    <div
                      role="gridcell"
                      aria-colindex={1}
                      data-component-item="table-checkbox-cell"
                      data-column-id="selection"
                      data-column-index={0}
                      tabIndex={-1}
                      data-grid-cell
                      data-grid-row={rowIndex + 1}
                      data-grid-col="0"
                      className={cn(
                        cellBase,
                        cellGapFirst,
                        "flex items-center"
                      )}
                      style={{ boxSizing: "border-box", gridRow: 1, gridColumn: 1 }}
                    >
                      {loading ? (
                        renderSkeleton()
                      ) : (
                        <button
                          type="button"
                          role="checkbox"
                          aria-label="Select row"
                          aria-checked={isSelected}
                          aria-disabled={!isSelectable || undefined}
                          data-component-item="table-checkbox-cell-box"
                          style={{ position: "relative", left: 0, top: 0.5 }}
                          data-checked={isSelected ? "" : undefined}
                          data-unchecked={!isSelected ? "" : undefined}
                          data-disabled={!isSelectable ? "" : undefined}
                          tabIndex={-1}
                          className={checkboxBoxClass}
                          onClick={(event) => {
                            event.stopPropagation()
                            if (isSelectable) toggleRow(rowId)
                          }}
                        >
                          {isSelected ? (
                            <span
                              aria-hidden="true"
                              data-component-item="table-checkbox-cell-indicator"
                              data-checked=""
                              className="flex size-full items-center justify-center text-text-main-on-brand forced-colors:text-[HighlightText]"
                            >
                              {checkboxIndicator()}
                            </span>
                          ) : null}
                        </button>
                      )}
                    </div>
                  ) : null}
                  {visibleColumns.map((column, columnIndex) => {
                    const kind = column.kind ?? "text"
                    const displayIndex = hasSelectionColumn
                      ? columnIndex + 1
                      : columnIndex
                    const gridCol = displayIndex + 1
                    const value = row[column.id]
                    const isEndAligned =
                      column.align === "end" ||
                      column.type === "number" ||
                      kind === "index" ||
                      kind === "actions"
                    const componentItem =
                      kind === "avatar"
                        ? "table-avatar-cell"
                        : kind === "badge"
                          ? "table-badge-cell"
                          : kind === "copy"
                            ? "table-copy-cell"
                            : kind === "link"
                              ? "table-link-cell"
                              : kind === "select"
                                ? "table-select-cell"
                                : kind === "actions"
                                  ? "table-action-cell"
                                  : kind === "index"
                                    ? "table-index-cell"
                                    : kind === "chevron"
                                      ? "table-chevron-cell"
                                      : "table-cell"
                    const isSpecialFlex =
                      kind === "avatar" ||
                      kind === "badge" ||
                      kind === "copy" ||
                      kind === "select" ||
                      kind === "actions" ||
                      kind === "custom"
                    return (
                      <div
                        key={column.id}
                        role="gridcell"
                        aria-colindex={displayIndex + 1}
                        aria-colspan={1}
                        aria-rowspan={1}
                        data-component-item={componentItem}
                        data-column-id={column.id}
                        data-column-index={displayIndex}
                        data-type={
                          kind === "select"
                            ? "single-select"
                            : column.type === "number"
                              ? "number"
                              : column.type === "date" ||
                                  column.type === "dateTime"
                                ? column.type
                                : undefined
                        }
                        tabIndex={-1}
                        data-grid-cell
                        data-grid-row={rowIndex + 1}
                        data-grid-col={displayIndex}
                        data-copyable={
                          kind === "text" ||
                          kind === "avatar" ||
                          kind === "badge" ||
                          kind === "copy" ||
                          kind === "select"
                            ? ""
                            : undefined
                        }
                        className={cn(
                          cellBase,
                          columnIndex === 0 && !hasSelectionColumn
                            ? cellGapFirst
                            : cellGapRest,
                          isEndAligned && "justify-end text-end",
                          column.type === "number" && "tabular-nums",
                          kind === "index" &&
                            "text-text-main-weak tabular-nums select-none",
                          kind === "actions" &&
                            "flex items-center py-2 last:[--table-cell-gap-end:0.5rem]",
                          kind === "copy" && "flex items-center gap-2 py-2",
                          kind === "select" && "flex items-center py-2",
                          kind === "avatar" && "flex items-center gap-2",
                          kind === "badge" && "flex items-center gap-2",
                          kind === "link" && "flex items-center",
                          kind === "custom" &&
                            cn(
                              "flex items-center",
                              isEndAligned && "justify-end"
                            ),
                          kind === "chevron" && "flex items-center justify-end",
                          isSpecialFlex && isEndAligned && kind !== "actions" && "text-end",
                          isTree &&
                            depth > 0 &&
                            "ps-[calc(var(--table-cell-gap-start)+1rem)]"
                        )}
                        style={{
                          boxSizing: "border-box",
                          gridRow: 1,
                          gridColumn: gridCol,
                        }}
                        onFocus={() => setActiveCell({ row: rowIndex + 1, col: displayIndex })}
                      >
                        {loading ? (
                          <div className="flex items-center">
                            {renderSkeleton()}
                          </div>
                        ) : skeletonRow ? null : (
                          renderCellContent({
                            column,
                            row,
                            value,
                            indexNumber: pageStart + rowIndex + 1,
                            onRowChange,
                            clickableRow: rowClickable,
                            pageStart,
                            displayIndex: rowIndex,
                          })
                        )}
                      </div>
                    )
                  })}
                </div>
              )
            })}
              </div>
            </div>
          </div>

          <div
            role="presentation"
            style={{ height: 0, gridColumn: "1 / -1" }}
          />
        </div>

        <div
          aria-atomic="true"
          aria-live="polite"
          data-slot="table-empty"
          data-component-item="table-empty"
          role="status"
          className="not-empty:flex not-empty:min-h-44 not-empty:items-center not-empty:justify-center not-empty:text-center not-empty:text-14-regular not-empty:text-text-main-weak"
        >
          {!loading && rows.length === 0 ? empty : null}
        </div>
      </div>

      {pageSize ? (
        <div
          data-slot="table-pagination"
          data-component-item="table-pagination"
          className="flex min-h-8.5 items-center justify-between gap-4 ps-3 pt-1 text-15-regular text-text-main-weak"
        >
          <div
            role="status"
            aria-live="polite"
            data-slot="table-pagination-status"
            data-component-item="table-pagination-status"
            dir="auto"
            className="min-w-0 truncate tabular-nums"
          >
            {totalRows < 0
              ? `Showing ${rows.length} items`
              : `Showing ${Math.min(
                  (currentPage + 1) * pageSize,
                  totalRows
                )} out of ${totalRows} items, page ${currentPage + 1} of ${pages}`}
          </div>
          <div
            data-slot="table-pagination-controls"
            data-component-item="table-pagination-controls"
            className="flex shrink-0 items-center gap-3 rounded-6 bg-surface-special-gray p-px print:hidden"
          >
            <button
              type="button"
              aria-label="Previous page"
              data-disabled={currentPage === 0 ? "" : undefined}
              disabled={currentPage === 0}
              tabIndex={0}
              data-component-item="table-pagination-previous"
              data-variant="tertiary"
              className={cn(buttonBaseClass, iconButtonClass)}
              onClick={() => setPage(Math.max(0, currentPage - 1))}
            >
              <svg
                aria-hidden="true"
                fill="none"
                height="16"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  d="M10 2.67L5.14 7.53C4.88 7.79 4.88 8.21 5.14 8.47L10 13.33"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
            <span
              aria-hidden="true"
              data-component-item="table-pagination-page"
              dir="ltr"
              className="text-14-regular tabular-nums"
            >
              {totalRows < 0 ? `${currentPage + 1}` : `${currentPage + 1} / ${pages}`}
            </span>
            <button
              type="button"
              aria-label="Next page"
              data-disabled={
                totalRows >= 0 && currentPage >= pages - 1 ? "" : undefined
              }
              disabled={
                totalRows < 0
                  ? pageSize !== undefined && rows.length < pageSize
                  : currentPage >= pages - 1
              }
              tabIndex={0}
              data-component-item="table-pagination-next"
              data-variant="tertiary"
              className={cn(buttonBaseClass, iconButtonClass)}
              onClick={() =>
                setPage(
                  Math.min(
                    Math.max(0, pages - 1),
                    currentPage + 1
                  )
                )
              }
            >
              <svg
                aria-hidden="true"
                fill="none"
                height="16"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  d="M6 2.67L10.86 7.53C11.12 7.79 11.12 8.21 10.86 8.47L6 13.33"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export type TableDataProps<Row extends { id: TableRowId } = { id: TableRowId }> =
  TableRootProps<Row>

function Table<Row extends { id: TableRowId }>(
  props: TableRootProps<Row>
): React.JSX.Element
function Table(
  props: React.ComponentProps<"table">
): React.JSX.Element
function Table(props: any) {
  if (Array.isArray(props.columns)) {
    return <DataTable {...props} />
  }
  return <LegacyTable {...props} />
}

const TableRoot = DataTable

const TableNamespace = Object.assign(Table, {
  Root: TableRoot,
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
  Caption: TableCaption,
  Footer: TableFooter,
})

export {
  TableNamespace as Table,
  LegacyTable,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRoot,
  TableRow,
  tableHeadVariants,
}
