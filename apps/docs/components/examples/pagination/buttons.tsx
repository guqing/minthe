"use client"

import { useState } from "react"
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
  PaginationStatus,
  paginationItems,
} from "@minthe/ui/pagination"

type IconProps = { children: React.ReactNode; className?: string }

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
)

const ChevronLeft = () => (
  <Icon>
    <path d="M10 2.67L5.14 7.53C4.88 7.79 4.88 8.21 5.14 8.47L10 13.33" />
  </Icon>
)

const ChevronRight = () => (
  <Icon>
    <path d="M6 2.67L10.86 7.53C11.12 7.79 11.12 8.21 10.86 8.47L6 13.33" />
  </Icon>
)

const TOTAL = 248
const PAGE_SIZE = 20
const COUNT = Math.ceil(TOTAL / PAGE_SIZE)

export function PaginationButtonsDemo() {
  const [page, setPage] = useState(1)
  const first = (page - 1) * PAGE_SIZE + 1
  const last = Math.min(page * PAGE_SIZE, TOTAL)

  return (
    <Pagination aria-label="Changelog pages">
      <PaginationStatus>
        Showing {first} to {last} of {TOTAL} updates
      </PaginationStatus>
      <PaginationList>
        <PaginationItem>
          <PaginationPrevious
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => {
              setPage(page - 1)
            }}
          >
            <ChevronLeft />
          </PaginationPrevious>
        </PaginationItem>
        {paginationItems({ count: COUNT, page }).map((entry) => (
          <PaginationItem key={entry}>
            {typeof entry === "number" ? (
              <PaginationPage
                aria-label={`Page ${entry}`}
                current={entry === page}
                onClick={() => {
                  setPage(entry)
                }}
              >
                {entry}
              </PaginationPage>
            ) : (
              <PaginationEllipsis>…</PaginationEllipsis>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            aria-label="Next page"
            disabled={page === COUNT}
            onClick={() => {
              setPage(page + 1)
            }}
          >
            <ChevronRight />
          </PaginationNext>
        </PaginationItem>
      </PaginationList>
    </Pagination>
  )
}
