"use client"

import { FormulaError, FormulaLabel } from "@minthe/ui/formula"

const SOURCE = String.raw`\frac{1}{`

export function FormulaErrorDemo() {
  return (
    <p className="max-w-120 text-15-regular text-text-main-base">
      The total is{" "}
      <FormulaError>
        <FormulaLabel>Invalid formula: </FormulaLabel>
        {SOURCE}
      </FormulaError>
      .
    </p>
  )
}
