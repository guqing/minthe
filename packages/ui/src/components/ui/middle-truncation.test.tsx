import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { MiddleTruncation } from "./middle-truncation"

describe("MiddleTruncation", () => {
  it("leaves short strings untouched", () => {
    render(<MiddleTruncation value="docs/intro" start={8} end={8} />)

    const element = screen.getByText("docs/intro")
    expect(element).toHaveAttribute("data-slot", "middle-truncation")
    expect(element).not.toHaveAttribute("data-truncated")
    expect(element).not.toHaveAttribute("title")
  })

  it("cuts the middle while keeping start and end visible", () => {
    render(
      <MiddleTruncation
        value="0123456789abcdefghij"
        start={6}
        end={4}
      />
    )

    const element = screen.getByText("012345…ghij")
    expect(element).toHaveAttribute("data-truncated", "")
    expect(element).toHaveAttribute("title", "0123456789abcdefghij")
    expect(element).toHaveClass("whitespace-nowrap")
  })

  it("uses the default 8/8 character budget", () => {
    render(
      <MiddleTruncation value="sk_sample_0123456789abcdefghijklmnop" />
    )

    expect(
      screen.getByText("sk_live_…ijklmnop")
    ).toBeInTheDocument()
  })

  it("supports a custom ellipsis and explicit title", () => {
    render(
      <MiddleTruncation
        value="https://example.com/very/long/path"
        start={8}
        end={8}
        ellipsis="..."
        title="Full URL"
      />
    )

    expect(
      screen.getByText("https://...ong/path")
    ).toHaveAttribute("title", "Full URL")
  })
})
