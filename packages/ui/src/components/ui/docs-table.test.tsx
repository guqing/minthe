import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  DocsTable,
  DocsTableCopyValue,
  type DocsTableColumn,
  type DocsTableRow,
} from "./docs-table"

const columns: DocsTableColumn[] = [
  { key: "field", header: "Field" },
  { key: "status", header: "Status" },
  { key: "endpoint", header: "Endpoint" },
  { key: "value", header: "Value" },
]

const rows: DocsTableRow[] = [
  {
    id: "api-key",
    cells: {
      field: "API key",
      status: { badge: { label: "Required", variant: "success" } },
      endpoint: {
        link: { href: "/docs/auth", label: "Authentication" },
      },
      value: { copyable: "sk_sample_123", copyLabel: "Copy API key" },
    },
  },
  {
    id: "cursor",
    cells: {
      field: "Cursor",
      status: { badge: { label: "Optional", variant: "outline" } },
      endpoint: { link: { href: "/docs/pagination", label: "Pagination" } },
      value: "opaque string",
    },
  },
]

function mockClipboard() {
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  })
  return writeText
}

describe("DocsTable", () => {
  it("renders header row, row header, badge, link and copyable value", async () => {
    const user = userEvent.setup()
    const writeText = mockClipboard()
    const onCopy = vi.fn()
    render(
      <DocsTable
        columns={columns}
        rows={rows}
        rowHeader
        caption="Authentication fields"
        onCopy={onCopy}
      />
    )

    expect(
      screen.getByRole("table", { name: "Authentication fields" })
    ).toBeInTheDocument()
    expect(screen.getByRole("columnheader", { name: "Field" })).toBeInTheDocument()
    const rowHeader = screen.getByRole("rowheader", { name: "API key" })
    expect(rowHeader).toHaveAttribute("data-variant", "row")
    expect(rowHeader).toHaveClass("text-body", "text-foreground")
    expect(screen.getByText("Required")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Authentication" })).toHaveAttribute(
      "href",
      "/docs/auth"
    )
    expect(screen.getByText("sk_sample_123")).toBeInTheDocument()

    const copyButton = screen.getByRole("button", { name: "Copy API key" })
    expect(copyButton).toHaveAttribute("data-slot", "button")
    expect(copyButton).toHaveAttribute("data-component", "docs-table-copy-button")
    await user.click(copyButton)
    expect(writeText).toHaveBeenCalledWith("sk_sample_123")
    expect(onCopy).toHaveBeenCalledWith("sk_sample_123")
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Copied" })
      ).toBeInTheDocument()
    )
  })

  it("renders the first column as a cell when rowHeader is false", () => {
    render(<DocsTable columns={columns} rows={rows} />)

    expect(screen.queryByRole("rowheader")).not.toBeInTheDocument()
    expect(screen.getByRole("cell", { name: "API key" })).toBeInTheDocument()
  })

  it("paginates rows with the optional pager", async () => {
    const user = userEvent.setup()
    const paginatedColumns: DocsTableColumn[] = [
      { key: "name", header: "Name" },
    ]
    const paginatedRows: DocsTableRow[] = Array.from({ length: 5 }, (_, index) => ({
      id: `row-${index + 1}`,
      cells: { name: `Row ${index + 1}` },
    }))

    render(
      <DocsTable
        columns={paginatedColumns}
        rows={paginatedRows}
        pageSize={2}
      />
    )

    expect(screen.getByText("Row 1")).toBeInTheDocument()
    expect(screen.getByText("Row 2")).toBeInTheDocument()
    expect(screen.queryByText("Row 3")).not.toBeInTheDocument()
    expect(screen.getByRole("status")).toHaveTextContent("Showing 1–2 of 5")

    await user.click(screen.getByRole("button", { name: "Next" }))
    expect(screen.getByText("Row 3")).toBeInTheDocument()
    expect(screen.getByText("Row 4")).toBeInTheDocument()
    expect(screen.queryByText("Row 1")).not.toBeInTheDocument()
    expect(screen.getByRole("status")).toHaveTextContent("Showing 3–4 of 5")

    await user.click(screen.getByRole("button", { name: "Page 3" }))
    expect(screen.getByText("Row 5")).toBeInTheDocument()
    expect(screen.getByRole("status")).toHaveTextContent("Showing 5–5 of 5")
  })

  it("renders a custom empty message", () => {
    render(
      <DocsTable
        columns={[{ key: "name", header: "Name" }]}
        rows={[]}
        emptyMessage="Nothing here yet"
      />
    )

    expect(screen.getByText("Nothing here yet")).toBeInTheDocument()
  })

  it("exports a standalone copyable value", async () => {
    const user = userEvent.setup()
    const writeText = mockClipboard()
    render(<DocsTableCopyValue value="abc123" />)

    await user.click(screen.getByRole("button", { name: "Copy abc123" }))
    expect(writeText).toHaveBeenCalledWith("abc123")
  })
})
