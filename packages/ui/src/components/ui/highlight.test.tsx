import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Highlight } from "./highlight"

describe("Highlight", () => {
  it("renders a mark element with default styling", () => {
    render(<Highlight>made with Mentha</Highlight>)

    const mark = screen.getByText("made with Mentha")
    expect(mark.tagName).toBe("MARK")
    expect(mark).toHaveAttribute("data-slot", "highlight")
    expect(mark).toHaveAttribute("data-color", "default")
    expect(mark).toHaveAttribute("data-background", "default")
    expect(mark).toHaveClass("bg-brand/15")
  })

  it("supports color and background variants together", () => {
    render(
      <div>
        <Highlight color="destructive" background="destructive">
          Breaking change
        </Highlight>
        <Highlight color="success" background="success">
          Shipped
        </Highlight>
        <Highlight color="info" background="none">
          Read more
        </Highlight>
      </div>
    )

    expect(screen.getByText("Breaking change")).toHaveClass(
      "text-destructive",
      "bg-destructive-surface"
    )
    expect(screen.getByText("Shipped")).toHaveClass(
      "text-success",
      "bg-success-surface"
    )
    expect(screen.getByText("Read more")).toHaveClass(
      "text-info",
      "bg-transparent"
    )
  })

  it("forwards native mark attributes", () => {
    render(<Highlight id="term" title="Definition">Term</Highlight>)
    expect(screen.getByText("Term")).toHaveAttribute("id", "term")
    expect(screen.getByText("Term")).toHaveAttribute("title", "Definition")
  })
})
