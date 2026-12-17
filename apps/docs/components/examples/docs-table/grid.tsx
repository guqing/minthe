"use client"

import {
  DocsTable,
  DocsTableBody,
  DocsTableCell,
  DocsTableContent,
  DocsTableHeader,
  DocsTableHeaderCell,
  DocsTableRow,
  DocsTableRowHeader,
} from "@minthe/ui/docs-table"

const ROWS = [
  {
    enterprise: "Custom",
    free: "100",
    label: "Requests per minute",
    pro: "10,000",
  },
  { enterprise: "Custom", free: "1", label: "Seats", pro: "5" },
  { enterprise: "Unlimited", free: "1", label: "Custom domains", pro: "3" },
]

export function DocsTableGridDemo() {
  return (
    <DocsTable className="w-full" variant="grid">
      <DocsTableContent aria-label="Limits per plan">
        <DocsTableHeader>
          <DocsTableRow>
            <DocsTableCell />
            <DocsTableHeaderCell>Free</DocsTableHeaderCell>
            <DocsTableHeaderCell>Pro</DocsTableHeaderCell>
            <DocsTableHeaderCell>Enterprise</DocsTableHeaderCell>
          </DocsTableRow>
        </DocsTableHeader>
        <DocsTableBody>
          {ROWS.map((row) => (
            <DocsTableRow key={row.label}>
              <DocsTableRowHeader>{row.label}</DocsTableRowHeader>
              <DocsTableCell data-numeric>{row.free}</DocsTableCell>
              <DocsTableCell data-numeric>{row.pro}</DocsTableCell>
              <DocsTableCell>{row.enterprise}</DocsTableCell>
            </DocsTableRow>
          ))}
        </DocsTableBody>
      </DocsTableContent>
    </DocsTable>
  )
}
