import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Divider } from "./divider"

describe("Divider", () => {
  it("renders a horizontal separator with a scaled hairline", () => {
    render(<Divider variant="solid" />)
    const separator = screen.getByRole("separator")
    expect(separator).toHaveAttribute("aria-orientation", "horizontal")
    expect(separator).toHaveAttribute("data-slot", "divider")
    expect(separator).toHaveAttribute("data-component-item", "divider")
    expect(separator).toHaveAttribute("data-orientation", "horizontal")
    expect(separator).toHaveAttribute("data-variant", "solid")
    expect(separator.className).toContain("text-stroke-main-base")
    const line = separator.querySelector('[data-component-item="divider-line"]')!
    expect(line.className).toContain("h-px")
    expect(line.className).toContain("scale-y-50")
    expect(line.className).toContain("bg-current")
  })

  it("draws dashed lines with the repeating gradient", () => {
    render(<Divider variant="dashed" />)
    const separator = screen.getByRole("separator")
    expect(separator.className).toContain("text-stroke-main-strong")
    const line = separator.querySelector('[data-component-item="divider-line"]')!
    expect(line.className).toContain(
      "bg-[repeating-linear-gradient(to_right,currentColor_0_6px,transparent_6px_12px)]"
    )
  })

  it("renders a labeled horizontal divider as a plain div", () => {
    const { container } = render(
      <Divider variant="dashed">continue with</Divider>
    )
    const divider = container.querySelector('[data-component-item="divider"]')!
    expect(divider).not.toHaveAttribute("role")
    expect(divider).toHaveTextContent("continue with")
    expect(
      divider.querySelectorAll('[data-component-item="divider-line"]')
    ).toHaveLength(2)
    expect(
      divider.querySelector('[data-component-item="divider-label"]')
    ).toHaveClass("text-13-bold", "text-text-main-weak")
  })

  it("renders a vertical separator and drops children", () => {
    render(
      <Divider orientation="vertical" variant="solid">
        hidden label
      </Divider>
    )
    const separator = screen.getByRole("separator")
    expect(separator).toHaveAttribute("aria-orientation", "vertical")
    expect(separator).not.toHaveTextContent("hidden label")
    expect(separator).toHaveClass("w-2")
    const line = separator.querySelector('[data-component-item="divider-line"]')!
    expect(line.className).toContain("scale-x-50")
    expect(line.className).toContain("print:scale-x-100")
  })
})
