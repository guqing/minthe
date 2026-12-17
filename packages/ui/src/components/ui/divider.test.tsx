import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Divider } from "./divider"

describe("Divider", () => {
  it("renders a horizontal separator with a scaled hairline", () => {
    render(<Divider variant="solid" />)
    const separator = screen.getByRole("separator")
    expect(separator).toHaveAttribute("aria-orientation", "horizontal")
    expect(separator).toHaveAttribute("data-slot", "divider")
    expect(separator.querySelector('[data-slot="divider-line"]')).toBeInTheDocument()
  })

  it("renders a labeled horizontal divider as a plain div", () => {
    const { container } = render(
      <Divider variant="dashed">continue with</Divider>
    )
    const divider = container.querySelector('[data-slot="divider"]')
    expect(divider).not.toHaveAttribute("role")
    expect(divider).toHaveTextContent("continue with")
    expect(divider?.querySelectorAll('[data-slot="divider-line"]')).toHaveLength(2)
  })

  it("renders a vertical separator and drops children", () => {
    render(
      <Divider variant="solid" orientation="vertical">
        hidden label
      </Divider>
    )
    const separator = screen.getByRole("separator")
    expect(separator).toHaveAttribute("aria-orientation", "vertical")
    expect(separator).not.toHaveTextContent("hidden label")
    expect(separator).toHaveClass("w-2")
  })
})
