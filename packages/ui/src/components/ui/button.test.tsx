import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"

describe("Button", () => {
  it("renders a native button and fires onClick", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Button variant="primary" size="base" onClick={onClick}>
        Publish
      </Button>
    )

    await user.click(screen.getByRole("button", { name: "Publish" }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it("renders an anchor via render and keeps href", () => {
    render(
      <Button
        variant="secondary"
        size="base"
        render={<a href="/docs" />}
        nativeButton={false}
      >
        Docs
      </Button>
    )

    expect(screen.getByRole("button", { name: "Docs" })).toHaveAttribute(
      "href",
      "/docs"
    )
  })

  it("exposes the disabled state", () => {
    render(
      <Button variant="secondary" size="base" disabled>
        Disabled
      </Button>
    )

    expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled()
  })

  it("renders an icon-only square button with an accessible label", () => {
    render(
      <Button variant="ghost" size="small" shape="square" aria-label="More" />
    )

    expect(screen.getByRole("button", { name: "More" })).toHaveClass(
      "aspect-square"
    )
  })

  it("keeps focus and blocks presses while loading", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Button variant="primary" size="base" loading onClick={onClick}>
        Save
      </Button>
    )

    const button = screen.getByRole("button", { name: /Save/ })
    expect(button).toHaveAttribute("aria-busy", "true")
    expect(button).not.toBeDisabled()

    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })
})
