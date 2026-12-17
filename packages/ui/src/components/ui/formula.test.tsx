import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  FormulaBlock,
  FormulaError,
  FormulaInline,
  FormulaLabel,
  FormulaText,
} from "./formula"

describe("Formula", () => {
  it("renders an inline formula", () => {
    render(
      <FormulaInline>
        <FormulaText>a² + b² = c²</FormulaText>
      </FormulaInline>
    )

    expect(screen.getByText("a² + b² = c²")).toHaveAttribute(
      "data-slot",
      "formula-text"
    )
    expect(
      document.querySelector('[data-slot="formula-inline"]')
    ).toHaveAttribute("data-folium-inline")
  })

  it("renders a focusable block with an accessible label", () => {
    render(
      <FormulaBlock aria-label="Gaussian integral">
        <FormulaLabel>Gaussian integral</FormulaLabel>
        <FormulaText>∫ e^-x² dx = √π</FormulaText>
      </FormulaBlock>
    )

    expect(
      document.querySelector('[data-slot="formula-block"]')
    ).toBeInTheDocument()
    const content = screen.getByRole("group", { name: "Gaussian integral" })
    expect(content).toHaveAttribute("tabindex", "0")
    expect(content).toHaveAttribute("dir", "ltr")
    expect(
      document.querySelector('[data-slot="formula-label"]')
    ).toBeInTheDocument()
  })

  it("renders an error fallback", () => {
    render(<FormulaError>{"\\frac{1"}</FormulaError>)
    expect(document.querySelector('[data-slot="formula-error"]')).toHaveTextContent(
      "\\frac{1"
    )
  })
})
