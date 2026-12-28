"use client";

import { Pagination, paginationItems } from "@minthe-ui/ui/pagination";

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

const PAGE = 6;
const COUNT = 12;

const LinksExample = () => (
  <Pagination.Root
    aria-label="Search results pages"
    className="w-full max-w-74"
  >
    <Pagination.List>
      <Pagination.Item>
        <Pagination.Previous
          nativeButton={false}
          render={<a aria-label="Previous page" href={`?page=${PAGE - 1}`} />}
        >
          <ChevronLeft />
        </Pagination.Previous>
      </Pagination.Item>
      {paginationItems({ count: COUNT, page: PAGE }).map((entry) => (
        <Pagination.Item key={entry}>
          {typeof entry === "number" ? (
            <Pagination.Page
              current={entry === PAGE}
              nativeButton={false}
              render={
                <a aria-label={`Page ${entry}`} href={`?page=${entry}`} />
              }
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
          nativeButton={false}
          render={<a aria-label="Next page" href={`?page=${PAGE + 1}`} />}
        >
          <ChevronRight />
        </Pagination.Next>
      </Pagination.Item>
    </Pagination.List>
  </Pagination.Root>
);

export default LinksExample;