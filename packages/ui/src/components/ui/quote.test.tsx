import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Quote, QuoteAttribution, QuoteMark, QuoteText } from "./quote"

describe("Quote", () => {
  it("renders a figure, blockquote and attribution", () => {
    render(
      <Quote variant="card">
        <QuoteText cite="https://example.com/source">
          Treat your docs as a product.
        </QuoteText>
        <QuoteAttribution>Docs as a product, Mintlify blog</QuoteAttribution>
      </Quote>
    )

    const root = screen.getByText("Treat your docs as a product.").closest(
      "figure"
    )
    expect(root).toHaveAttribute("data-component-item", "quote")
    expect(root).toHaveAttribute("data-variant", "card")
    expect(root).toHaveClass("rounded-box-8")
    const blockquote = screen.getByText("Treat your docs as a product.")
    expect(blockquote.tagName).toBe("BLOCKQUOTE")
    expect(blockquote).toHaveAttribute("data-component-item", "quote-text")
    expect(blockquote).toHaveAttribute("cite", "https://example.com/source")
    expect(blockquote).toHaveAttribute("dir", "auto")
    const attribution = screen.getByText("Docs as a product, Mintlify blog")
    expect(attribution.tagName).toBe("FIGCAPTION")
    expect(attribution).toHaveAttribute(
      "data-component-item",
      "quote-attribution"
    )
  })

  it("renders rule, card and plain variants", () => {
    const { container } = render(
      <div>
        <Quote variant="rule">Rule</Quote>
        <Quote variant="card">Card</Quote>
        <Quote variant="plain">Plain</Quote>
      </div>
    )

    const quotes = container.querySelectorAll('[data-component-item="quote"]')
    expect(quotes[0]).toHaveAttribute("data-variant", "rule")
    expect(quotes[0]).toHaveClass("before:w-0.5")
    expect(quotes[1]).toHaveAttribute("data-variant", "card")
    expect(quotes[1]).toHaveClass("bg-surface-main-surface-sunken-1")
    expect(quotes[2]).toHaveAttribute("data-variant", "plain")
    expect(quotes[2]).toHaveClass("p-2.5")
  })

  it("renders a decorative mark and forwards language", () => {
    const { container } = render(
      <Quote lang="fr" variant="plain">
        <QuoteMark data-testid="mark">“</QuoteMark>
        <QuoteText>La documentation est un produit.</QuoteText>
      </Quote>
    )

    expect(screen.getByTestId("mark")).toHaveAttribute("aria-hidden", "true")
    expect(screen.getByTestId("mark")).toHaveAttribute(
      "data-component-item",
      "quote-mark"
    )
    expect(container.querySelector("figure")).toHaveAttribute("lang", "fr")
  })

  it("keeps paragraph children as block content", () => {
    render(
      <Quote>
        <QuoteText>
          <p>First paragraph.</p>
          <p>Second paragraph.</p>
        </QuoteText>
      </Quote>
    )
    const blockquote = screen.getByText("First paragraph.").parentElement
    expect(blockquote).toHaveClass("m-0", "*:m-0")
    expect(screen.getByText("Second paragraph.").tagName).toBe("P")
  })
})
