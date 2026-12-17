"use client"

import { FormulaInline } from "@minthe/ui/formula"
import { renderToString } from "katex"

const ENERGY = renderToString(String.raw`E = mc^2`)

export function FormulaInlineDemo() {
  return (
    <p className="max-w-120 text-15-regular text-text-main-base">
      Mass and energy are related by{" "}
      <span className="whitespace-nowrap">
        <FormulaInline dangerouslySetInnerHTML={{ __html: ENERGY }} />.
      </span>
    </p>
  )
}
