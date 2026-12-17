"use client"

import { useState } from "react"
import {
  DocsTable,
  DocsTableBody,
  DocsTableCell,
  DocsTableContent,
  DocsTableHeader,
  DocsTableHeaderCell,
  DocsTableRow,
  type DocsTableLayout,
  type DocsTableVariant,
} from "@minthe/ui/docs-table"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

function buildCode(variant: DocsTableVariant, layout: DocsTableLayout) {
  return `import {
  DocsTable,
  DocsTableBody,
  DocsTableCell,
  DocsTableContent,
  DocsTableHeader,
  DocsTableHeaderCell,
  DocsTableRow,
} from "@minthe/ui/docs-table";

<DocsTable variant="${variant}">
  <DocsTableContent aria-label="Rate limits" layout="${layout}">
    <DocsTableHeader>
      <DocsTableRow>
        <DocsTableHeaderCell>Plan</DocsTableHeaderCell>
        <DocsTableHeaderCell>Description</DocsTableHeaderCell>
        <DocsTableHeaderCell align="end">Requests</DocsTableHeaderCell>
      </DocsTableRow>
    </DocsTableHeader>
    <DocsTableBody>
      <DocsTableRow>
        <DocsTableCell variant="strong">Free</DocsTableCell>
        <DocsTableCell>Free plan, per minute</DocsTableCell>
        <DocsTableCell align="end" data-numeric>100</DocsTableCell>
      </DocsTableRow>
    </DocsTableBody>
  </DocsTableContent>
</DocsTable>`
}

export function DocsTablePlayground() {
  const [variant, setVariant] = useState<DocsTableVariant>("minimal")
  const [layout, setLayout] = useState<DocsTableLayout>("equal")

  return (
    <PlaygroundPanel
      ariaLabel="Docs table playground preview"
      language="tsx"
      code={buildCode(variant, layout)}
      preview={
        <DocsTable key={`${variant}-${layout}`} className="w-full" variant={variant}>
          <DocsTableContent aria-label="Rate limits" layout={layout}>
            <DocsTableHeader>
              <DocsTableRow>
                <DocsTableHeaderCell>Plan</DocsTableHeaderCell>
                <DocsTableHeaderCell>Description</DocsTableHeaderCell>
                <DocsTableHeaderCell align="end">Requests</DocsTableHeaderCell>
              </DocsTableRow>
            </DocsTableHeader>
            <DocsTableBody>
              <DocsTableRow>
                <DocsTableCell variant="strong">Free</DocsTableCell>
                <DocsTableCell>Free plan, per minute</DocsTableCell>
                <DocsTableCell align="end" data-numeric>
                  100
                </DocsTableCell>
              </DocsTableRow>
              <DocsTableRow>
                <DocsTableCell variant="strong">Pro</DocsTableCell>
                <DocsTableCell>Pro plan, per minute</DocsTableCell>
                <DocsTableCell align="end" data-numeric>
                  10,000
                </DocsTableCell>
              </DocsTableRow>
            </DocsTableBody>
          </DocsTableContent>
        </DocsTable>
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "minimal", value: "minimal" },
            { label: "grid", value: "grid" },
          ],
          onChange: (value) => setVariant(value as DocsTableVariant),
        },
        {
          type: "segmented",
          label: "layout",
          value: layout,
          options: [
            { label: "equal", value: "equal" },
            { label: "auto", value: "auto" },
          ],
          onChange: (value) => setLayout(value as DocsTableLayout),
        },
      ]}
    />
  )
}
