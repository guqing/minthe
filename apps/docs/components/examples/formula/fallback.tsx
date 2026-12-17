"use client"

import { Formula } from "@minthe/ui/formula"

export function FormulaFallbackDemo() {
  return (
    <div className="w-full max-w-xl">
      <Formula
        variant="block"
        label="Invalid TeX falls back to source"
        tex={"\\frac{1"}
      />
    </div>
  )
}
