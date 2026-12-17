"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"

type PageToken = number | "ellipsis"

function buildPageRange(
  page: number,
  pageCount: number,
  siblingCount: number
): PageToken[] {
  if (pageCount <= 0) return []
  if (pageCount === 1) return [1]

  const sibling = Math.max(0, Math.floor(siblingCount))
  const leftSibling = Math.max(2, page - sibling)
  const rightSibling = Math.min(pageCount - 1, page + sibling)
  const showLeftEllipsis = leftSibling > 3
  const showRightEllipsis = rightSibling < pageCount - 2
  const tokens: PageToken[] = []

  if (showLeftEllipsis) {
    tokens.push(1, "ellipsis")
  } else {
    for (let item = 1; item < leftSibling; item += 1) {
      tokens.push(item)
    }
  }

  for (let item = leftSibling; item <= rightSibling; item += 1) {
    tokens.push(item)
  }

  if (showRightEllipsis) {
    tokens.push("ellipsis", pageCount)
  } else {
    for (let item = rightSibling + 1; item <= pageCount; item += 1) {
      tokens.push(item)
    }
  }

  return tokens
}

export interface PaginationProps
  extends Omit<React.ComponentProps<"nav">, "onChange"> {
  page?: number
  defaultPage?: number
  pageCount: number
  onPageChange?: (page: number) => void
  siblingCount?: number
  totalItems?: number
  pageSize?: number
  showSummary?: boolean
  disabled?: boolean
  previousLabel?: React.ReactNode
  nextLabel?: React.ReactNode
  navLabel?: string
}

function Pagination({
  page,
  defaultPage = 1,
  pageCount,
  onPageChange,
  siblingCount = 1,
  totalItems,
  pageSize,
  showSummary = true,
  disabled = false,
  previousLabel = "Previous",
  nextLabel = "Next",
  navLabel = "Pagination",
  className,
  "aria-label": ariaLabel,
  ...props
}: PaginationProps) {
  const [internalPage, setInternalPage] = React.useState(defaultPage)
  const totalPages = Math.max(1, Math.floor(pageCount))
  const requestedPage = page ?? internalPage
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages)
  const range = buildPageRange(currentPage, totalPages, siblingCount)

  const goToPage = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages)
    if (clamped === currentPage || disabled) return
    if (page === undefined) setInternalPage(clamped)
    onPageChange?.(clamped)
  }

  let summary = `Page ${currentPage} of ${totalPages}`
  if (totalItems !== undefined && pageSize && pageSize > 0) {
    const startItem =
      totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
    const endItem = Math.min(totalItems, currentPage * pageSize)
    summary = `Showing ${startItem}–${endItem} of ${totalItems}`
  }

  return (
    <nav
      data-slot="pagination"
      data-component="pagination"
      aria-label={ariaLabel ?? navLabel}
      className={cn(
        "flex w-full flex-wrap items-center justify-between gap-2",
        className
      )}
      {...props}
    >
      {showSummary ? (
        <span
          data-slot="pagination-summary"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="text-meta-sm tabular-nums text-muted-foreground"
        >
          {summary}
        </span>
      ) : null}
      <div
        data-slot="pagination-controls"
        className="flex items-center gap-1"
      >
        <Button
          type="button"
          data-component="pagination-previous"
          variant="ghost"
          size="small"
          disabled={disabled || currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
        >
          <ChevronLeft aria-hidden="true" />
          {previousLabel}
        </Button>
        <ul
          data-slot="pagination-list"
          className="flex items-center gap-1"
        >
          {range.map((token, index) =>
            token === "ellipsis" ? (
              <li
                key={`ellipsis-${index}`}
                data-slot="pagination-item"
                aria-hidden="true"
              >
                <span
                  data-slot="pagination-ellipsis"
                  className="inline-flex h-7 w-7 items-center justify-center text-meta-sm text-muted-foreground"
                >
                  …
                </span>
              </li>
            ) : (
              <li key={token} data-slot="pagination-item">
                <Button
                  type="button"
                  data-component="pagination-page"
                  variant={token === currentPage ? "secondary" : "ghost"}
                  size="small"
                  shape="square"
                  aria-label={`Page ${token}`}
                  aria-current={token === currentPage ? "page" : undefined}
                  disabled={disabled}
                  onClick={() => goToPage(token)}
                >
                  {token}
                </Button>
              </li>
            )
          )}
        </ul>
        <Button
          type="button"
          data-component="pagination-next"
          variant="ghost"
          size="small"
          disabled={disabled || currentPage >= totalPages}
          onClick={() => goToPage(currentPage + 1)}
        >
          {nextLabel}
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </nav>
  )
}

export { Pagination }
