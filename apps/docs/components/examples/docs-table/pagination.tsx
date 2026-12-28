"use client";

import { Table } from "@minthe-ui/ui/docs-table";
import { useState } from "react";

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
);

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
);

const PAGE_SIZE = 4;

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
];

const PaginationExample = () => {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(EVENTS.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const visible = EVENTS.slice(start, start + PAGE_SIZE);
  return (
    <Table.Root className="w-full" variant="grid">
      <Table.Content aria-label="Events" aria-rowcount={EVENTS.length + 1}>
        <Table.Header>
          <Table.Row aria-rowindex={1}>
            <Table.HeaderCell>Event</Table.HeaderCell>
            <Table.HeaderCell align="end">Retention</Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {visible.map((event, index) => (
            <Table.Row aria-rowindex={start + index + 2} key={event.name}>
              <Table.Cell variant="strong">{event.name}</Table.Cell>
              <Table.Cell align="end">{event.retention} days</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Content>
      <Table.Pagination>
        <Table.PaginationStatus>
          Showing {start + 1} to {start + visible.length} of {EVENTS.length}{" "}
          rows
        </Table.PaginationStatus>
        <Table.PaginationControls>
          <Table.PaginationPrevious
            aria-label="Previous page"
            disabled={page === 0}
            onClick={() => {
              setPage(page - 1);
            }}
          >
            <ChevronLeft />
          </Table.PaginationPrevious>
          <Table.PaginationPage>
            {page + 1} / {pages}
          </Table.PaginationPage>
          <Table.PaginationNext
            aria-label="Next page"
            disabled={page === pages - 1}
            onClick={() => {
              setPage(page + 1);
            }}
          >
            <ChevronRight />
          </Table.PaginationNext>
        </Table.PaginationControls>
      </Table.Pagination>
    </Table.Root>
  );
};

export default PaginationExample;
