"use client"

import { FormulaBlock } from "@minthe/ui/formula"
import { renderToString } from "katex"

const QUADRATIC = renderToString(
  String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
  { displayMode: true }
)

export function FormulaBlockDemo() {
  return (
    <FormulaBlock
      aria-label="Quadratic formula"
      className="w-full max-w-120"
      dangerouslySetInnerHTML={{ __html: QUADRATIC }}
    />
  )
}
