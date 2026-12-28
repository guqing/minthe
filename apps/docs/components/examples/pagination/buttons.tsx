"use client";

import { Pagination, paginationItems } from "@minthe-ui/ui/pagination";
import { useState } from "react";

type IconProps = { children: React.ReactNode; className?: string };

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
);

const ChevronLeft = () => (
  <Icon>
    <path d="M10 2.67L5.14 7.53C4.88 7.79 4.88 8.21 5.14 8.47L10 13.33" />
  </Icon>
);

const ChevronRight = () => (
  <Icon>
    <path d="M6 2.67L10.86 7.53C11.12 7.79 11.12 8.21 10.86 8.47L6 13.33" />
  </Icon>
);

const TOTAL = 248;
const PAGE_SIZE = 20;
const COUNT = Math.ceil(TOTAL / PAGE_SIZE);

const ButtonsExample = () => {
  const [page, setPage] = useState(1);
  const first = (page - 1) * PAGE_SIZE + 1;
  const last = Math.min(page * PAGE_SIZE, TOTAL);

  return (
    <Pagination.Root aria-label="Changelog pages">
      <Pagination.Status>
        Showing {first} to {last} of {TOTAL} updates
      </Pagination.Status>
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Previous
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => {
              setPage(page - 1);
            }}
          >
            <ChevronLeft />
          </Pagination.Previous>
        </Pagination.Item>
        {paginationItems({ count: COUNT, page }).map((entry) => (
          <Pagination.Item key={entry}>
            {typeof entry === "number" ? (
              <Pagination.Page
                aria-label={`Page ${entry}`}
                current={entry === page}
                onClick={() => {
                  setPage(entry);
                }}
              >
                {entry}
              </Pagination.Page>
            ) : (
              <Pagination.Ellipsis>…</Pagination.Ellipsis>
            )}
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next
            aria-label="Next page"
            disabled={page === COUNT}
            onClick={() => {
              setPage(page + 1);
            }}
          >
            <ChevronRight />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>
  );
};

export default ButtonsExample;