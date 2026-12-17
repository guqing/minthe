"use client"

import { FormulaInline } from "@minthe/ui/formula"

export function FormulaInlineDemo() {
  return (
    <p className="max-w-xl text-body-lg text-foreground">
      The area of a circle is{" "}
      <FormulaInline>{"A = \\pi r^2"}</FormulaInline> and its circumference is{" "}
      <FormulaInline>{"C = 2\\pi r"}</FormulaInline>.
    </p>
  )
}
