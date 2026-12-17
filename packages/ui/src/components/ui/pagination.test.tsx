import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Pagination } from "./pagination"

describe("Pagination", () => {
  it("renders a labelled nav with a live count and aria-current page", () => {
    render(<Pagination pageCount={5} />)

    const nav = screen.getByRole("navigation", { name: "Pagination" })
    expect(nav).toHaveAttribute("data-slot", "pagination")
    expect(screen.getByRole("status")).toHaveTextContent("Page 1 of 5")
    const page1 = screen.getByRole("button", { name: "Page 1" })
    expect(page1).toHaveAttribute("aria-current", "page")
    expect(page1).toHaveAttribute("data-slot", "button")
    expect(page1).toHaveAttribute("data-component", "pagination-page")
    const previous = screen.getByRole("button", { name: "Previous" })
    expect(previous).toHaveAttribute("data-slot", "button")
    expect(previous).toHaveAttribute("data-component", "pagination-previous")
    expect(previous).toBeDisabled()
    const next = screen.getByRole("button", { name: "Next" })
    expect(next).toHaveAttribute("data-slot", "button")
    expect(next).toHaveAttribute("data-component", "pagination-next")
    expect(next).toBeEnabled()
  })

  it("navigates with prev, next, numbered pages and updates the live count", async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    render(<Pagination pageCount={5} onPageChange={onPageChange} />)

    await user.click(screen.getByRole("button", { name: "Next" }))
    expect(screen.getByRole("status")).toHaveTextContent("Page 2 of 5")
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(onPageChange).toHaveBeenLastCalledWith(2)

    await user.click(screen.getByRole("button", { name: "Page 4" }))
    expect(screen.getByRole("status")).toHaveTextContent("Page 4 of 5")
    expect(screen.getByRole("button", { name: "Page 4" })).toHaveAttribute(
      "aria-current",
      "page"
    )

    await user.click(screen.getByRole("button", { name: "Next" }))
    expect(screen.getByRole("status")).toHaveTextContent("Page 5 of 5")
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Previous" })).toBeEnabled()

    await user.click(screen.getByRole("button", { name: "Previous" }))
    expect(screen.getByRole("status")).toHaveTextContent("Page 4 of 5")
    expect(screen.getByRole("button", { name: "Page 4" })).toHaveAttribute(
      "aria-current",
      "page"
    )
  })

  it("collapses distant pages into ellipses", () => {
    render(<Pagination pageCount={10} defaultPage={5} />)

    expect(screen.getByRole("button", { name: "Page 1" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Page 4" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Page 5" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Page 6" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Page 10" })).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Page 2" })
    ).not.toBeInTheDocument()
    expect(document.querySelectorAll('[data-slot="pagination-ellipsis"]')).toHaveLength(2)
  })

  it("respects controlled page values and item counts", async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    render(
      <Pagination
        page={2}
        pageCount={5}
        totalItems={42}
        pageSize={10}
        onPageChange={onPageChange}
      />
    )

    expect(screen.getByRole("status")).toHaveTextContent(
      "Showing 11–20 of 42"
    )
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute(
      "aria-current",
      "page"
    )

    await user.click(screen.getByRole("button", { name: "Next" }))
    expect(onPageChange).toHaveBeenCalledWith(3)
    expect(screen.getByRole("status")).toHaveTextContent(
      "Showing 11–20 of 42"
    )
  })

  it("disables all controls when disabled", () => {
    render(<Pagination pageCount={3} disabled />)

    for (const button of screen.getAllByRole("button")) {
      expect(button).toBeDisabled()
    }
  })

  it("can hide the summary", () => {
    render(<Pagination pageCount={3} showSummary={false} />)
    expect(screen.queryByRole("status")).not.toBeInTheDocument()
  })
})
