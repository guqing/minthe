"use client"

import * as React from "react"
import {
  DocsTable,
  type DocsTableColumn,
  type DocsTableRow,
} from "@minthe/ui/docs-table"

const columns: DocsTableColumn[] = [
  { key: "parameter", header: "Parameter" },
  { key: "type", header: "Type" },
  { key: "status", header: "Status" },
  { key: "default", header: "Default" },
  { key: "notes", header: "Notes" },
]

const rows: DocsTableRow[] = [
  {
    id: "limit",
    cells: {
      parameter: "limit",
      type: "number",
      status: { badge: { label: "Required", variant: "success" } },
      default: { copyable: "20", copyLabel: "Copy default limit" },
      notes: { link: { href: "/docs/limits", label: "Rate limits" } },
    },
  },
  {
    id: "cursor",
    cells: {
      parameter: "cursor",
      type: "string",
      status: { badge: { label: "Optional", variant: "outline" } },
      default: { copyable: "eyJwYWdlIjoyfQ", copyLabel: "Copy cursor example" },
      notes: "Opaque cursor from the previous response",
    },
  },
  {
    id: "team_id",
    cells: {
      parameter: "team_id",
      type: "string",
      status: { badge: { label: "Optional", variant: "outline" } },
      default: "—",
      notes: {
        link: { href: "/docs/teams", label: "Team workspaces" },
      },
    },
  },
  {
    id: "include_archived",
    cells: {
      parameter: "include_archived",
      type: "boolean",
      status: { badge: { label: "Deprecated", variant: "warning" } },
      default: { copyable: "false", copyLabel: "Copy default value" },
      notes: "Use the status filter instead",
    },
  },
]

export function DocsTableApiParameterDemo() {
  const [copied, setCopied] = React.useState("None")

  return (
    <div className="flex w-full flex-col gap-2">
      <DocsTable
        columns={columns}
        rows={rows}
        rowHeader
        caption="Query parameters"
        onCopy={setCopied}
      />
      <p className="text-meta-sm text-muted-foreground">
        Last copied: {copied}
      </p>
    </div>
  )
}
