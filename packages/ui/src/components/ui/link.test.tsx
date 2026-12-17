import type * as React from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ArrowRight, Mail } from "lucide-react"
import { describe, expect, it, vi } from "vitest"
import { Link } from "./link"

describe("Link", () => {
  it("renders a 15px underlined anchor", () => {
    render(<Link href="/docs">Read the docs</Link>)

    const link = screen.getByRole("link", { name: "Read the docs" })
    expect(link).toHaveAttribute("href", "/docs")
    expect(link).toHaveAttribute("data-slot", "link")
    expect(link).toHaveClass("text-body-lg", "underline", "decoration-1")
  })

  it("renders optional left and right icons", () => {
    const { container } = render(
      <Link href="/contact" iconLeft={<Mail />} iconRight={<ArrowRight />}>
        Contact us
      </Link>
    )

    const icons = container.querySelectorAll('[data-slot="link-icon"]')
    expect(icons).toHaveLength(2)
    expect(icons[0]).toHaveAttribute("data-position", "left")
    expect(icons[1]).toHaveAttribute("data-position", "right")
    expect(screen.getByRole("link", { name: "Contact us" })).toBeInTheDocument()
  })

  it("adds external attributes and an external icon when external", () => {
    const { container } = render(
      <Link href="https://example.com" external>
        Example
      </Link>
    )

    const link = screen.getByRole("link", { name: "Example" })
    expect(link).toHaveAttribute("target", "_blank")
    expect(link).toHaveAttribute("rel", "noopener noreferrer")
    expect(link).toHaveAttribute("data-external", "")
    expect(
      container.querySelector(
        '[data-slot="link-icon"][data-position="right"] svg'
      )
    ).toBeInTheDocument()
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
