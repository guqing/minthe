"use client"

import { useState } from "react"
import {
  DocsTable,
  DocsTableBody,
  DocsTableCell,
  DocsTableContent,
  DocsTableHeader,
  DocsTableHeaderCell,
  DocsTablePagination,
  DocsTablePaginationControls,
  DocsTablePaginationNext,
  DocsTablePaginationPage,
  DocsTablePaginationPrevious,
  DocsTablePaginationStatus,
  DocsTableRow,
} from "@minthe/ui/docs-table"

const ChevronLeft = () => (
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
)

const ChevronRight = () => (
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
)

const PAGE_SIZE = 4

const EVENTS = [
  { name: "page.viewed", retention: 30 },
  { name: "search.query", retention: 45 },
  { name: "feedback.sent", retention: 60 },
  { name: "assistant.asked", retention: 75 },
  { name: "link.clicked", retention: 90 },
  { name: "code.copied", retention: 105 },
  { name: "tab.changed", retention: 120 },
  { name: "video.played", retention: 135 },
  { name: "api.requested", retention: 150 },
  { name: "page.printed", retention: 165 },
]

export function DocsTablePaginationDemo() {
  const [page, setPage] = useState(0)
  const pages = Math.ceil(EVENTS.length / PAGE_SIZE)
  const start = page * PAGE_SIZE
  const visible = EVENTS.slice(start, start + PAGE_SIZE)
  return (
    <DocsTable className="w-full" variant="grid">
      <DocsTableContent aria-label="Events" aria-rowcount={EVENTS.length + 1}>
        <DocsTableHeader>
          <DocsTableRow aria-rowindex={1}>
            <DocsTableHeaderCell>Event</DocsTableHeaderCell>
            <DocsTableHeaderCell align="end">Retention</DocsTableHeaderCell>
          </DocsTableRow>
        </DocsTableHeader>
        <DocsTableBody>
          {visible.map((event, index) => (
            <DocsTableRow aria-rowindex={start + index + 2} key={event.name}>
              <DocsTableCell variant="strong">{event.name}</DocsTableCell>
              <DocsTableCell align="end">{event.retention} days</DocsTableCell>
            </DocsTableRow>
          ))}
        </DocsTableBody>
      </DocsTableContent>
      <DocsTablePagination>
        <DocsTablePaginationStatus>
          Showing {start + 1} to {start + visible.length} of {EVENTS.length}{" "}
          rows
        </DocsTablePaginationStatus>
        <DocsTablePaginationControls>
          <DocsTablePaginationPrevious
            aria-label="Previous page"
            disabled={page === 0}
            onClick={() => {
              setPage(page - 1)
            }}
          >
            <ChevronLeft />
          </DocsTablePaginationPrevious>
          <DocsTablePaginationPage>
            {page + 1} / {pages}
          </DocsTablePaginationPage>
          <DocsTablePaginationNext
            aria-label="Next page"
            disabled={page === pages - 1}
            onClick={() => {
              setPage(page + 1)
            }}
          >
            <ChevronRight />
          </DocsTablePaginationNext>
        </DocsTablePaginationControls>
      </DocsTablePagination>
    </DocsTable>
  )
}
