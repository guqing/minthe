import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  ConditionalContent,
  ConditionalContentContent,
  ConditionalContentDescription,
  ConditionalContentHeader,
  ConditionalContentTitle,
} from "./conditional-content"

describe("ConditionalContent", () => {
  it("renders a striped group with a header and body", () => {
    const { container } = render(
      <ConditionalContent>
        <ConditionalContentHeader>
          <ConditionalContentTitle>Internal only</ConditionalContentTitle>
          <ConditionalContentDescription>Enterprise plan</ConditionalContentDescription>
        </ConditionalContentHeader>
        <ConditionalContentContent data-folium-flow="prose">
          Private notes.
        </ConditionalContentContent>
      </ConditionalContent>
    )

    const root = screen.getByRole("group")
    expect(root).toHaveAttribute("data-slot", "conditional-content")
    expect(root).toHaveAttribute("data-component-item", "conditional-content")
    expect(root.className).toContain("bg-[repeating-linear-gradient")
    expect(screen.getByText("Internal only")).toHaveAttribute(
      "data-slot",
      "conditional-content-title"
    )
    expect(screen.getByText("Enterprise plan")).toHaveAttribute(
      "data-slot",
      "conditional-content-description"
    )
    expect(
      container.querySelector('[data-component-item="conditional-content-stroke"]')
    ).toBeInTheDocument()
    const body = container.querySelector(
      '[data-slot="conditional-content-body"]'
    )
    expect(body).toHaveTextContent("Private notes.")
    expect(body).toHaveAttribute("data-folium-flow", "prose")
  })

  it("accepts a custom role", () => {
    render(
      <ConditionalContent role="note">Visible to beta readers.</ConditionalContent>
    )
    expect(screen.getByRole("note")).toBeInTheDocument()
  })
})
