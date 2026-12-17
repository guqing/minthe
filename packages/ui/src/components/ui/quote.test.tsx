import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Quote } from "./quote"

describe("Quote", () => {
  it("renders a blockquote with attribution and cite", () => {
    render(
      <Quote cite="https://example.com/source" attribution="Ada Lovelace">
        Documentation is part of the product.
      </Quote>
    )

    const blockquote = document.querySelector("blockquote")
    expect(blockquote).toBeInTheDocument()
    expect(blockquote).toHaveAttribute("data-slot", "quote-content")
    expect(blockquote).toHaveAttribute("cite", "https://example.com/source")
    expect(blockquote).toHaveTextContent("Documentation is part of the product.")

    const attribution = screen.getByText("Ada Lovelace")
    expect(attribution.closest("figcaption")).toHaveAttribute(
      "data-slot",
      "quote-attribution"
    )
  })

  it("renders rule, card and ornament variants", () => {
    const { container } = render(
      <div>
        <Quote variant="rule">Rule quote</Quote>
        <Quote variant="card">Card quote</Quote>
        <Quote variant="ornament">Ornament quote</Quote>
      </div>
    )

    const quotes = container.querySelectorAll('[data-slot="quote"]')
    expect(quotes[0]).toHaveAttribute("data-variant", "rule")
    expect(quotes[0]).toHaveClass("border-l-2")
    expect(quotes[1]).toHaveAttribute("data-variant", "card")
    expect(quotes[1]).toHaveClass("bg-card")
    expect(quotes[2]).toHaveAttribute("data-variant", "ornament")

    const mark = container.querySelector('[data-slot="quote-mark"]')
    expect(mark).toHaveAttribute("aria-hidden", "true")
  })
})
