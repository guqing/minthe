import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { ConditionalContent } from "./conditional-content"

describe("ConditionalContent", () => {
  it("renders a striped note with default label", () => {
    const { container } = render(
      <ConditionalContent>Only visible to beta readers.</ConditionalContent>
    )

    const root = screen.getByRole("note")
    expect(root).toHaveAttribute("data-slot", "conditional-content")
    expect(root.style.backgroundImage).toContain("repeating-linear-gradient")
    expect(root.style.backgroundImage).toContain("var(--muted)")
    expect(root.style.backgroundImage).toContain("var(--surface-sunken)")
    expect(screen.getByText("Conditional content")).toBeInTheDocument()
    expect(screen.getByText("Only visible to beta readers.")).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="conditional-content-body"]')
    ).toBeInTheDocument()
  })

  it("renders an audience badge and custom label", () => {
    render(
      <ConditionalContent label="Internal only" audience="Enterprise plan">
        Private notes.
      </ConditionalContent>
    )

    expect(screen.getByText("Internal only")).toHaveAttribute(
      "data-slot",
      "conditional-content-label"
    )
    expect(screen.getByText("Enterprise plan")).toHaveAttribute(
      "data-slot",
      "conditional-content-audience"
    )
  })

  it("can hide the header when label is null", () => {
    render(
      <ConditionalContent label={null} audience={null}>
        Bare block.
      </ConditionalContent>
    )

    expect(
      document.querySelector('[data-slot="conditional-content-header"]')
    ).not.toBeInTheDocument()
    expect(screen.getByText("Bare block.")).toBeInTheDocument()
  })
})
