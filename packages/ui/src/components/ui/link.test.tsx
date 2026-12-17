import type * as React from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Link } from "./link"

describe("Link", () => {
  it("renders a 15px underlined anchor with the label hooks", () => {
    render(<Link href="/docs">Read the docs</Link>)

    const link = screen.getByRole("link", { name: "Read the docs" })
    expect(link).toHaveAttribute("href", "/docs")
    expect(link).toHaveAttribute("data-component-item", "link")
    expect(link).toHaveAttribute("data-slot", "link")
    expect(link.className).toContain("text-15-regular")
    expect(link.className).toContain("no-underline")
    expect(
      link.querySelector('[data-component-item="link-box"]')
    ).toBeInTheDocument()
    expect(
      link.querySelector('[data-component-item="link-label"]')
    ).toHaveTextContent("Read the docs")
  })

  it("renders a built-in arrow for iconRight", () => {
    render(
      <Link href="https://example.com" iconRight rel="noreferrer" target="_blank">
        Guide
      </Link>
    )

    const icon = document.querySelector(
      '[data-component-item="link-end-icon"]'
    )!
    expect(icon.querySelector("svg")).toBeInTheDocument()
  })

  it("renders custom start and end icons", () => {
    const { container } = render(
      <Link href="/contact" iconLeft={<svg data-testid="left" />} iconRight={<svg data-testid="right" />}>
        Contact us
      </Link>
    )

    expect(screen.getByTestId("left")).toBeInTheDocument()
    expect(screen.getByTestId("right")).toBeInTheDocument()
    expect(
      container.querySelector('[data-component-item="link-start-icon"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[data-component-item="link-end-icon"]')
    ).toBeInTheDocument()
  })

  it("drops href, handler, and render when disabled", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Link
        disabled
        href="/docs"
        onClick={onClick}
        render={<a href="/other" />}
      >
        Docs
      </Link>
    )

    const link = screen.getByRole("link", { name: "Docs" })
    expect(link).not.toHaveAttribute("href")
    expect(link).toHaveAttribute("role", "link")
    expect(link).toHaveAttribute("aria-disabled", "true")
    expect(link).toHaveAttribute("tabindex", "-1")
    expect(link).toHaveAttribute("data-disabled", "")

    await user.click(link)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("renders the render element with merged props", () => {
    render(
      <Link render={<a href="/settings" data-testid="render-link" />}>
        Settings
      </Link>
    )

    const link = screen.getByTestId("render-link")
    expect(link).toHaveAttribute("href", "/settings")
    expect(link).toHaveAttribute("data-component-item", "link")
    expect(link).toHaveTextContent("Settings")
  })

  it("applies the truncate layout", () => {
    render(
      <Link href="#guide" truncate>
        A long migration guide
      </Link>
    )

    const link = screen.getByRole("link", { name: "A long migration guide" })
    expect(link.className).toContain("max-w-full")
    expect(
      link.querySelector('[data-component-item="link-label"]')!.parentElement!
        .className
    ).toContain("truncate")
  })

  it("forwards click handlers", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn((event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
    })
    render(
      <Link href="#section" onClick={onClick}>
        Jump
      </Link>
    )

    await user.click(screen.getByRole("link", { name: "Jump" }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
