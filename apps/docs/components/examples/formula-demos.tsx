"use client"

import { Formula, FormulaBlock, FormulaInline } from "@minthe/ui/formula"

export function FormulaInlineDemo() {
  return (
    <p className="text-body-lg">
      The area of a circle is <FormulaInline>{"A = \\pi r^2"}</FormulaInline>{" "}
      and its circumference is{" "}
      <FormulaInline>{"C = 2\\pi r"}</FormulaInline>.
    </p>
  )
}

export function FormulaBlockDemo() {
  return (
    <FormulaBlock label="Gaussian integral">
      {"\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}"}
    </FormulaBlock>
  )
}

export function FormulaErrorFallbackDemo() {
  return (
    <Formula
      variant="block"
      label="Invalid TeX falls back to source"
      tex={"\\frac{1"}
    />
  )
}
