"use client"

import * as React from "react"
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

export function DocsTableDefaultDemo() {
  const [copied, setCopied] = React.useState("None")

  return (
    <div className="flex w-full flex-col gap-2">
      <DocsTable
        columns={columns}
        rows={rows}
        rowHeader
        caption="Request fields"
        onCopy={setCopied}
      />
      <p className="text-meta-sm text-muted-foreground">
        Last copied: {copied}
      </p>
    </div>
  )
}
