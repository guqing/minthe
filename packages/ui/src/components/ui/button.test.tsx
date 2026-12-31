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

    const link = screen.getByRole("button", { name: "Docs" })
    expect(link).toHaveAttribute("href", "/docs")
    expect(link).toHaveAttribute("data-component-item", "button")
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
      <Button
        aria-label="More"
        iconLeft={<svg data-testid="icon" />}
        shape="square"
        size="base"
        variant="ghost"
      />
    )

    const button = screen.getByRole("button", { name: "More" })
    expect(button.className).toContain("w-8")
    expect(button.className).toContain("px-0")
    expect(screen.getByTestId("icon")).toBeInTheDocument()
  })

  it("renders icon slots, shortcut, and active state", () => {
    render(
      <Button
        active
        iconLeft={<svg data-testid="left" />}
        iconRight={<svg data-testid="right" />}
        shortcut={<kbd>S</kbd>}
        size="base"
        variant="secondary"
      >
        Save
      </Button>
    )

    const button = screen.getByRole("button", { name: "Save" })
    expect(button).toHaveAttribute("data-active", "")
    expect(screen.getByTestId("left")).toBeInTheDocument()
    expect(screen.getByTestId("right")).toBeInTheDocument()
    expect(button.querySelector('[aria-hidden="true"] kbd')).toBeInTheDocument()
    expect(button.querySelector('[data-component-item="button-label"]')).toHaveTextContent(
      "Save"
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
    expect(button).toHaveAttribute("data-loading", "")
    expect(button).toHaveAttribute("aria-disabled", "true")
    expect(button).not.toHaveAttribute("disabled")

    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
    expect(screen.getByText("Loading")).toBeInTheDocument()
    expect(
      button.querySelector('[data-component-item="spinner"]')
    ).toBeInTheDocument()
  })

  it("allows an immediate retry after loading ends while the spinner exits", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const { rerender } = render(
      <Button variant="primary" size="base" loading onClick={onClick}>
        Save
      </Button>
    )

    const button = screen.getByRole("button", { name: /Save/ })
    rerender(
      <Button variant="primary" size="base" loading={false} onClick={onClick}>
        Save
      </Button>
    )

    expect(button).not.toHaveAttribute("aria-busy")
    expect(button).toHaveAttribute("data-loading", "")
    expect(button).not.toBeDisabled()

    await user.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it("wraps the label in a crossfade span only when loading is passed", () => {
    const { rerender } = render(
      <Button variant="primary" size="base">
        Save
      </Button>
    )

    expect(
      screen
        .getByRole("button", { name: "Save" })
        .querySelector('[aria-live="polite"]')
    ).not.toBeInTheDocument()

    rerender(
      <Button variant="primary" size="base" loading={false}>
        Save
      </Button>
    )

    expect(
      screen
        .getByRole("button", { name: "Save" })
        .querySelector('[aria-live="polite"]')
    ).toBeInTheDocument()
  })
})
