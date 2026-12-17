"use client"

import { FormulaBlock } from "@minthe/ui/formula"

export function FormulaLabeledFormulaCardDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <p className="text-body text-muted-foreground">
        Posterior probability follows directly from the prior and likelihood:
      </p>
      <FormulaBlock label="Bayes' theorem">
        {"P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}"}
      </FormulaBlock>
    </div>
  )
}
