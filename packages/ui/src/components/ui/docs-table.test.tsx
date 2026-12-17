import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  DocsTable,
  DocsTableBody,
  DocsTableCell,
  DocsTableContent,
  DocsTableCopied,
  DocsTableCopiedIcon,
  DocsTableCopy,
  DocsTableCopyLabel,
  DocsTableHeader,
  DocsTableHeaderCell,
  DocsTableRow,
  DocsTableRowHeader,
} from "./docs-table"

function mockClipboard() {
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  })
  return writeText
}

describe("DocsTable", () => {
  it("renders a native table with header and row header cells", () => {
    render(
      <DocsTable variant="grid">
        <DocsTableContent aria-label="Limits">
          <DocsTableHeader>
            <DocsTableRow>
              <DocsTableCell />
              <DocsTableHeaderCell align="end">Requests</DocsTableHeaderCell>
            </DocsTableRow>
          </DocsTableHeader>
          <DocsTableBody>
            <DocsTableRow>
              <DocsTableRowHeader>Free</DocsTableRowHeader>
              <DocsTableCell align="end" data-numeric>
                100
              </DocsTableCell>
            </DocsTableRow>
          </DocsTableBody>
        </DocsTableContent>
      </DocsTable>
    )

    expect(screen.getByRole("table", { name: "Limits" })).toBeInTheDocument()
    expect(screen.getByRole("columnheader", { name: "Requests" })).toHaveClass(
      "text-end"
    )
    expect(screen.getByRole("rowheader", { name: "Free" })).toHaveAttribute(
      "data-component-item",
      "docs-table-row-header"
    )
    expect(screen.getByRole("cell", { name: "100" })).toHaveAttribute(
      "data-numeric",
      "true"
    )
  })

  it("copies values and announces the result", async () => {
    const user = userEvent.setup()
    const writeText = mockClipboard()

    render(
      <DocsTable>
        <DocsTableContent aria-label="Keys">
          <DocsTableBody>
            <DocsTableRow>
              <DocsTableCell>
                <DocsTableCopy text="sk_sample_123">
                  sk_sample_123
                  <DocsTableCopiedIcon>
                    <svg aria-hidden="true" />
                  </DocsTableCopiedIcon>
                  <DocsTableCopyLabel>Copy the Free key</DocsTableCopyLabel>
                  <DocsTableCopied>Copied</DocsTableCopied>
                </DocsTableCopy>
              </DocsTableCell>
            </DocsTableRow>
          </DocsTableBody>
        </DocsTableContent>
      </DocsTable>
    )

    const button = screen.getByRole("button", { name: "Copy the Free key" })
    await user.click(button)
    expect(writeText).toHaveBeenCalledWith("sk_sample_123")
    expect(
      document.querySelector('[data-component-item="docs-table-status"]')
    ).toHaveTextContent("Copied")
  })
})
