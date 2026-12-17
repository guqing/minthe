"use client"

import {
  DocsTable,
  type DocsTableColumn,
  type DocsTableRow,
} from "@minthe/ui/docs-table"

const columns: DocsTableColumn[] = [
  { key: "field", header: "Field" },
  { key: "type", header: "Type" },
  { key: "status", header: "Status" },
  { key: "reference", header: "Reference" },
  { key: "example", header: "Example", align: "right" },
]

const rows: DocsTableRow[] = [
  {
    id: "cursor",
    cells: {
      field: "cursor",
      type: "string",
      status: { badge: { label: "Optional", variant: "outline" } },
      reference: {
        link: { href: "/docs/pagination", label: "Pagination guide" },
      },
      example: { copyable: "eyJwYWdlIjoyfQ", copyLabel: "Copy cursor" },
    },
  },
  {
    id: "limit",
    cells: {
      field: "limit",
      type: "number",
      status: { badge: { label: "Required", variant: "success" } },
      reference: {
        link: { href: "/docs/limits", label: "Rate limits" },
      },
      example: { copyable: "20", copyLabel: "Copy limit" },
    },
  },
  {
    id: "legacy",
    cells: {
      field: "legacy_cursor",
      type: "string",
      status: { badge: { label: "Deprecated", variant: "warning" } },
      reference: {
        link: {
          href: "https://example.com/changelog",
          label: "Changelog",
          external: true,
        },
      },
      example: { copyable: "abc123", copyLabel: "Copy legacy cursor" },
    },
  },
]

export function DocsTableDemo() {
  return (
    <DocsTable
      columns={columns}
      rows={rows}
      rowHeader
      caption="Request fields"
    />
  )
}

const pagerColumns: DocsTableColumn[] = [
  { key: "key", header: "Key" },
  { key: "value", header: "Value" },
  { key: "type", header: "Type" },
]

const pagerRows: DocsTableRow[] = Array.from({ length: 5 }, (_, index) => ({
  id: `row-${index + 1}`,
  cells: {
    key: `key_${index + 1}`,
    value: `value_${index + 1}`,
    type: { badge: { label: index % 2 === 0 ? "string" : "number", variant: "secondary" } },
  },
}))

export function DocsTablePagerDemo() {
  return (
    <DocsTable
      columns={pagerColumns}
      rows={pagerRows}
      rowHeader
      pageSize={2}
      caption="Environment variables"
    />
  )
}
