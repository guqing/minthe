import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Frame } from "./frame"

describe("Frame", () => {
  it("renders a gray box with optional caption", () => {
    render(
      <Frame caption="Dashboard overview">
        <div data-testid="example">Example</div>
      </Frame>
    )

    const frame = document.querySelector('[data-slot="frame"]')
    expect(frame?.tagName).toBe("FIGURE")
    const content = document.querySelector('[data-slot="frame-content"]')
    expect(content?.className).toContain("rounded-[calc(var(--corner-box-10)-4px)]")
    expect(content?.className).toContain("p-3")
    expect(content).toContainElement(screen.getByTestId("example"))

    const caption = screen.getByText("Dashboard overview")
    expect(caption.tagName).toBe("FIGCAPTION")
    expect(caption).toHaveAttribute("data-slot", "frame-caption")
  })

  it("omits the caption and accepts contentClassName", () => {
    render(
      <Frame contentClassName="p-4">
        <span>Body</span>
      </Frame>
    )

    expect(
      document.querySelector('[data-slot="frame-caption"]')
    ).not.toBeInTheDocument()
    expect(document.querySelector('[data-slot="frame-content"]')).toHaveClass(
      "p-4"
    )
  })
})
