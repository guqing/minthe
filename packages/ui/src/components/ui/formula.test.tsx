import { render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { Formula, FormulaBlock, FormulaInline } from "./formula"

describe("Formula", () => {
  it("renders an inline formula with KaTeX after lazy loading", async () => {
    const { container } = render(
      <FormulaInline ariaLabel="Pythagorean theorem">
        {"a^2 + b^2 = c^2"}
      </FormulaInline>
    )

    await waitFor(
      () =>
        expect(
          container.querySelector('[data-slot="formula"][data-state="ready"]')
        ).toBeInTheDocument(),
      { timeout: 10000 }
    )
    expect(container.querySelector(".katex")).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="formula-content"]')
    ).toHaveAttribute("data-rendered", "")
    const root = container.querySelector('[data-slot="formula"]')
    expect(root).toHaveAttribute("role", "math")
    expect(root).toHaveAttribute("aria-label", "Pythagorean theorem")
    expect(container.querySelector("math")).not.toBeNull()
    expect(container.querySelector(".katex-mathml")).toBeInTheDocument()
  })

  it("renders a block card with a label", async () => {
    const { container } = render(
      <FormulaBlock label="Gaussian integral" ariaLabel="Gaussian integral">
        {"\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}"}
      </FormulaBlock>
    )

    expect(screen.getByText("Gaussian integral")).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="formula-card"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="formula"]')
    ).toHaveAttribute("data-variant", "block")

    await waitFor(
      () => expect(container.querySelector(".katex-display")).toBeInTheDocument(),
      { timeout: 10000 }
    )
  })

  it("falls back to source text when the formula cannot be parsed", async () => {
    const onError = vi.fn()
    const { container } = render(
      <Formula tex={"\\frac{1"} onError={onError} />
    )

    await waitFor(
      () =>
        expect(
          container.querySelector('[data-slot="formula"][data-state="error"]')
        ).toBeInTheDocument(),
      { timeout: 10000 }
    )
    const fallback = container.querySelector(
      '[data-slot="formula-fallback"]'
    )
    expect(fallback).toHaveTextContent("\\frac{1")
    expect(onError).toHaveBeenCalled()
  })

  it("supports the generic Formula component in block mode", async () => {
    const { container } = render(
      <Formula variant="block" tex={"E = mc^2"} />
    )
    expect(
      container.querySelector('[data-slot="formula"]')
    ).toHaveAttribute("data-variant", "block")
    await waitFor(
      () => expect(container.querySelector(".katex")).toBeInTheDocument(),
      { timeout: 10000 }
    )
  })
})
