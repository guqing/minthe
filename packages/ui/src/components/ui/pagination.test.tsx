import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
  paginationItems,
} from "./pagination"

function Demo({ onPageChange }: { onPageChange?: (page: number) => void }) {
  return (
    <Pagination aria-label="Pages">
      <PaginationList>
        <PaginationItem>
          <PaginationPrevious aria-label="Previous page" disabled />
        </PaginationItem>
        {paginationItems({ count: 10, page: 1 }).map((entry) => (
          <PaginationItem key={entry}>
            {typeof entry === "number" ? (
              <PaginationPage
                aria-label={`Page ${entry}`}
                current={entry === 1}
                onClick={() => onPageChange?.(entry)}
              >
                {entry}
              </PaginationPage>
            ) : (
              <PaginationEllipsis>…</PaginationEllipsis>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext aria-label="Next page" onClick={() => onPageChange?.(2)} />
        </PaginationItem>
      </PaginationList>
    </Pagination>
  )
}

describe("Pagination", () => {
  it("renders a nav landmark with numbered pages, ellipsis and icons", () => {
    render(<Demo />)

    const nav = screen.getByRole("navigation", { name: "Pages" })
    expect(nav).toHaveAttribute("data-slot", "pagination")
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(screen.getByRole("button", { name: "Page 10" })).toBeInTheDocument()
    expect(screen.getByText("…")).toHaveAttribute(
      "data-component-item",
      "pagination-ellipsis"
    )
    expect(screen.getByRole("button", { name: "Previous page" })).toHaveAttribute(
      "aria-disabled",
      "true"
    )
  })

  it("reports page clicks", async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    render(<Demo onPageChange={onPageChange} />)

    await user.click(screen.getByRole("button", { name: "Page 2" }))
    expect(onPageChange).toHaveBeenCalledWith(2)
  })

  it("computes stable page items with ellipses", () => {
    expect(paginationItems({ count: 10, page: 1 })).toEqual([
      1,
      2,
      3,
      4,
      5,
      "end-ellipsis",
      10,
    ])
    expect(paginationItems({ count: 12, page: 6 })).toEqual([
      1,
      "start-ellipsis",
      5,
      6,
      7,
      "end-ellipsis",
      12,
    ])
    expect(paginationItems({ count: 5, page: 3 })).toEqual([1, 2, 3, 4, 5])
    expect(paginationItems({ count: 12, page: 99 })).toEqual(
      paginationItems({ count: 12, page: 12 })
    )
  })
})
