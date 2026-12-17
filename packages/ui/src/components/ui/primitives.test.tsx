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

    expect(screen.getByText("Default")).toHaveAttribute("data-slot", "badge")
    expect(screen.getByText("Published")).toHaveClass("text-success")
  })

  it("renders Kbd", () => {
    render(<Kbd>⌘K</Kbd>)
    expect(screen.getByText("⌘K")).toHaveAttribute("data-slot", "kbd")
  })

  it("announces Spinner as a status", () => {
    render(<Spinner />)
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument()
  })

  it("renders Skeleton and Separator", () => {
    render(
      <div>
        <Skeleton data-testid="skeleton" />
        <Separator />
      </div>
    )

    expect(screen.getByTestId("skeleton")).toHaveClass("animate-pulse")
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
