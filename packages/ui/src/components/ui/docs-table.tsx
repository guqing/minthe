"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/cn"
import { Badge, type BadgeProps } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"
import { Pagination } from "@/components/ui/pagination"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export type DocsTableBadge = {
  label: React.ReactNode
  variant?: BadgeProps["variant"]
  size?: BadgeProps["size"]
}

export type DocsTableCellLink = {
  href: string
  label?: React.ReactNode
  external?: boolean
}

export type DocsTableCellObject = {
  text?: React.ReactNode
  badge?: DocsTableBadge
  link?: DocsTableCellLink
  copyable?: string | number
  copyLabel?: string
}

export type DocsTableCellValue = React.ReactNode | DocsTableCellObject

export type DocsTableColumn = {
  key: string
  header: React.ReactNode
  align?: "left" | "center" | "right"
}

export type DocsTableRow = {
  id?: string
  cells: Record<string, DocsTableCellValue>
}

export interface DocsTableProps {
  columns: DocsTableColumn[]
  rows: DocsTableRow[]
  caption?: React.ReactNode
  rowHeader?: boolean
  emptyMessage?: React.ReactNode
  pageSize?: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  onCopy?: (value: string) => void
  className?: string
}

export interface DocsTableCopyValueProps
  extends Omit<React.ComponentProps<"span">, "children" | "onCopy"> {
  value: string
  copyLabel?: string
  onCopy?: (value: string) => void
}

function DocsTableCopyValue({
  value,
  copyLabel,
  onCopy,
  className,
  ...props
}: DocsTableCopyValueProps) {
  const [copied, setCopied] = React.useState(false)
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleCopy = async () => {
    if (!navigator.clipboard?.writeText) return
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      onCopy?.(value)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <span
      data-slot="docs-table-copyable"
      className={cn("inline-flex max-w-full items-center gap-1", className)}
      {...props}
    >
      <code
        data-slot="docs-table-copyable-value"
        className="min-w-0 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-code-sm text-foreground"
      >
        {value}
      </code>
      <Button
        type="button"
        data-component="docs-table-copy-button"
        variant="ghost"
        size="small"
        shape="square"
        aria-label={copied ? "Copied" : copyLabel ?? `Copy ${value}`}
        onClick={handleCopy}
      >
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </Button>
    </span>
  )
}

function isCellObject(value: DocsTableCellValue): value is DocsTableCellObject {
  return (
    typeof value === "object" &&
    value !== null &&
    !React.isValidElement(value) &&
    !Array.isArray(value) &&
    ("text" in value ||
      "badge" in value ||
      "link" in value ||
      "copyable" in value)
  )
}

function alignClassName(align: DocsTableColumn["align"]) {
  if (align === "center") return "text-center"
  if (align === "right") return "text-right"
  return undefined
}

function DocsTableCellContent({
  value,
  onCopy,
}: {
  value: DocsTableCellValue
  onCopy?: (value: string) => void
}) {
  if (value === null || value === undefined) return null

  if (!isCellObject(value)) {
    return <>{value}</>
  }

  return (
    <span
      data-slot="docs-table-cell-content"
      className="inline-flex flex-wrap items-center gap-1.5"
    >
      {value.text !== undefined && value.text !== null ? (
        <span data-slot="docs-table-cell-text">{value.text}</span>
      ) : null}
      {value.link ? (
        <Link
          href={value.link.href}
          iconRight={value.link.external || undefined}
          rel={value.link.external ? "noreferrer" : undefined}
          target={value.link.external ? "_blank" : undefined}
        >
          {value.link.label ?? value.link.href}
        </Link>
      ) : null}
      {value.badge ? (
        <Badge
          variant={value.badge.variant}
          size={value.badge.size ?? "small"}
        >
          {value.badge.label}
        </Badge>
      ) : null}
      {value.copyable !== undefined && value.copyable !== null ? (
        <DocsTableCopyValue
          value={String(value.copyable)}
          copyLabel={value.copyLabel}
          onCopy={onCopy}
        />
      ) : null}
    </span>
  )
}

function DocsTable({
  columns,
  rows,
  caption,
  rowHeader = false,
  emptyMessage = "No data",
  pageSize,
  page,
  defaultPage = 1,
  onPageChange,
  onCopy,
  className,
}: DocsTableProps) {
  const [internalPage, setInternalPage] = React.useState(defaultPage)
  const usesPager = Boolean(pageSize && pageSize > 0)
  const totalPages = usesPager
    ? Math.max(1, Math.ceil(rows.length / (pageSize as number)))
    : 1
  const requestedPage = page ?? internalPage
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages)

  const visibleRows = usesPager
    ? rows.slice(
        (currentPage - 1) * (pageSize as number),
        currentPage * (pageSize as number)
      )
    : rows

  const handlePageChange = (nextPage: number) => {
    if (page === undefined) setInternalPage(nextPage)
    onPageChange?.(nextPage)
  }

  return (
    <div
      data-slot="docs-table"
      data-component="docs-table"
      className={cn("flex w-full flex-col gap-3", className)}
    >
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead
                key={column.key}
                className={alignClassName(column.align)}
              >
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visibleRows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={Math.max(1, columns.length)}
                className="py-6 text-center"
              >
                <span className="text-muted-foreground">{emptyMessage}</span>
              </TableCell>
            </TableRow>
          ) : (
            visibleRows.map((row, rowIndex) => (
              <TableRow key={row.id ?? rowIndex}>
                {columns.map((column, columnIndex) => {
                  const content = (
                    <DocsTableCellContent
                      value={row.cells[column.key]}
                      onCopy={onCopy}
                    />
                  )

                  if (rowHeader && columnIndex === 0) {
                    return (
                      <TableHead
                        key={column.key}
                        scope="row"
                        variant="row"
                        className={alignClassName(column.align)}
                      >
                        {content}
                      </TableHead>
                    )
                  }

                  return (
                    <TableCell
                      key={column.key}
                      className={alignClassName(column.align)}
                    >
                      {content}
                    </TableCell>
                  )
                })}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      {usesPager && totalPages > 1 ? (
        <div data-slot="docs-table-pager" className="flex items-center">
          <Pagination
            page={currentPage}
            pageCount={totalPages}
            totalItems={rows.length}
            pageSize={pageSize}
            onPageChange={handlePageChange}
          />
        </div>
      ) : null}
    </div>
  )
}

export { DocsTable, DocsTableCopyValue }
