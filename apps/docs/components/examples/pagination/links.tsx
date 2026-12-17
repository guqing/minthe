"use client"

import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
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

const PAGE = 6
const COUNT = 12

export function PaginationLinksDemo() {
  return (
    <Pagination
      aria-label="Search results pages"
      className="w-full max-w-74"
    >
      <PaginationList>
        <PaginationItem>
          <PaginationPrevious
            nativeButton={false}
            render={<a aria-label="Previous page" href={`?page=${PAGE - 1}`} />}
          >
            <ChevronLeft />
          </PaginationPrevious>
        </PaginationItem>
        {paginationItems({ count: COUNT, page: PAGE }).map((entry) => (
          <PaginationItem key={entry}>
            {typeof entry === "number" ? (
              <PaginationPage
                current={entry === PAGE}
                nativeButton={false}
                render={
                  <a aria-label={`Page ${entry}`} href={`?page=${entry}`} />
                }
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
            nativeButton={false}
            render={<a aria-label="Next page" href={`?page=${PAGE + 1}`} />}
          >
            <ChevronRight />
          </PaginationNext>
        </PaginationItem>
      </PaginationList>
    </Pagination>
  )
}
