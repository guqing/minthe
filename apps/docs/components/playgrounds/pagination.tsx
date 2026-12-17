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
  paginationItems,
} from "@minthe/ui/pagination"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `"use client";

import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
  paginationItems,
} from "@minthe/ui/pagination";
import { useState } from "react";

const COUNT = 10;

const PaginationHero = () => {
  const [page, setPage] = useState(1);

  return (
    <Pagination aria-label="Pages" className="w-full max-w-74">
      <PaginationList>
        <PaginationItem>
          <PaginationPrevious
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft />
          </PaginationPrevious>
        </PaginationItem>
        {paginationItems({ count: COUNT, page }).map((entry) => (
          <PaginationItem key={entry}>
            {typeof entry === "number" ? (
              <PaginationPage
                aria-label={\`Page \${entry}\`}
                current={entry === page}
                onClick={() => setPage(entry)}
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
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight />
          </PaginationNext>
        </PaginationItem>
      </PaginationList>
    </Pagination>
  );
};`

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

const COUNT = 10

function PaginationHero() {
  const [page, setPage] = useState(1)

  return (
    <Pagination aria-label="Pages" className="w-full max-w-74">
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

export function PaginationPlayground() {
  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      ariaLabel="Pagination playground preview"
      preview={<PaginationHero />}
    />
  )
}
