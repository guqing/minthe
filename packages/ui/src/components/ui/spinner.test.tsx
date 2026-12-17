import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Spinner } from "./spinner"

describe("Spinner", () => {
  it("renders a hidden 16px svg with a track and arc", () => {
    const { container } = render(<Spinner />)
    const svg = container.querySelector("svg")!
    expect(svg).toHaveAttribute("aria-hidden", "true")
    expect(svg).toHaveAttribute("data-component-item", "spinner")
    expect(svg).toHaveAttribute("data-slot", "spinner")
    expect(svg).toHaveClass("size-4")
    expect(
      svg.querySelector('[data-component-item="spinner-track"]')
    ).toBeInTheDocument()
    expect(
      svg.querySelector('[data-component-item="spinner-indicator"]')
    ).toBeInTheDocument()
  })

  it("merges className and drops the default text color", () => {
    const { container } = render(
      <Spinner className="text-text-alert-destructive" />
    )
    const svg = container.querySelector("svg")!
    const classes = svg.getAttribute("class")!
    expect(classes).toContain("text-text-alert-destructive")
    expect(classes).not.toContain("text-icon-main-base")
  })
})
