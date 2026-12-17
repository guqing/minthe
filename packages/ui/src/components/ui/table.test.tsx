import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./table"

describe("Table", () => {
  it("renders a semantic data table with caption, header, body and footer", () => {
    const { container } = render(
      <Table>
        <TableCaption>Monthly usage</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Plan</TableHead>
            <TableHead>Requests</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Starter</TableCell>
            <TableCell>10,000</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell>Growth</TableCell>
            <TableCell>100,000</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell>110,000</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    )

    expect(screen.getByRole("table", { name: "Monthly usage" })).toBeInTheDocument()
    expect(screen.getByRole("columnheader", { name: "Plan" })).toHaveAttribute(
      "data-slot",
      "table-head"
    )
    expect(screen.getAllByRole("row")).toHaveLength(4)
    expect(screen.getByRole("cell", { name: "Starter" })).toHaveAttribute(
      "data-slot",
      "table-cell"
    )
    expect(screen.getByText("Total")).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="table-container"]')
    ).toBeInTheDocument()
    expect(container.querySelector('[data-slot="table"]')).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="table-header"]')
    ).toBeInTheDocument()
    expect(container.querySelector('[data-slot="table-body"]')).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="table-footer"]')
    ).toBeInTheDocument()
    expect(container.querySelector('[data-slot="table-row"]')).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="table-caption"]')
    ).toBeInTheDocument()
  })

  it("supports a row header variant for scope=row cells", () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableHead scope="row" variant="row">
              API key
            </TableHead>
            <TableCell>Required</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    const rowHeader = screen.getByRole("rowheader", { name: "API key" })
    expect(rowHeader).toHaveAttribute("data-variant", "row")
    expect(rowHeader).toHaveClass("text-body", "text-foreground", "whitespace-normal")
  })

  it("marks the selected row with state data", () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow data-state="selected">
            <TableCell>Selected</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    expect(container.querySelector('[data-state="selected"]')).toHaveClass(
      "data-[state=selected]:bg-accent"
    )
  })
})
