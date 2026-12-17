import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Badge } from "./badge"
import { Kbd } from "./kbd"
import { ScrollArea } from "./scroll-area"
import { Separator } from "./separator"
import { Skeleton } from "./skeleton"
import { Spinner } from "./spinner"

describe("primitives", () => {
  it("renders Badge variants", () => {
    render(
      <div>
        <Badge>Default</Badge>
        <Badge variant="success">Published</Badge>
      </div>
    )

    expect(screen.getByText("Default").closest("[data-slot=badge]")).toHaveAttribute(
      "data-slot",
      "badge"
    )
    expect(screen.getByText("Published").closest("[data-slot=badge]")).toHaveClass(
      "bg-surface-alert-success"
    )
  })

  it("renders Kbd", () => {
    const { container } = render(<Kbd>K</Kbd>)
    const kbd = container.querySelector("kbd")!
    expect(kbd).toHaveAttribute("data-slot", "kbd")
    expect(kbd).toHaveTextContent("K")
  })

  it("renders Spinner as a hidden svg", () => {
    const { container } = render(<Spinner />)
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true")
  })

  it("renders Skeleton and Separator", () => {
    render(
      <div>
        <Skeleton data-testid="skeleton" />
        <Separator />
      </div>
    )

    expect(screen.getByTestId("skeleton")).toHaveAttribute(
      "data-component-item",
      "skeleton"
    )
    expect(screen.getByRole("separator")).toBeInTheDocument()
  })

  it("renders ScrollArea viewport", () => {
    render(
      <ScrollArea className="h-40 w-40">
        <div>Content</div>
      </ScrollArea>
    )

    expect(
      document.querySelector('[data-slot="scroll-area-viewport"]')
    ).toBeInTheDocument()
    expect(screen.getByText("Content")).toBeInTheDocument()
  })
})
