"use client"

import { FormulaBlock } from "@minthe/ui/formula"

export function FormulaBlockDemo() {
  return (
    <div className="w-full max-w-xl">
      <FormulaBlock label="Gaussian integral">
        {"\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}"}
      </FormulaBlock>
    </div>
  )
}
