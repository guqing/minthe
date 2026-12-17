"use client"

import { FormulaBlock } from "@minthe/ui/formula"
import { renderToString } from "katex"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const PYTHAGORAS = renderToString(String.raw`a^2 + b^2 = c^2`, {
  displayMode: true,
})

const code = `import { FormulaBlock } from "@minthe/ui/formula";
import { renderToString } from "katex";

const PYTHAGORAS = renderToString(String.raw\`a^2 + b^2 = c^2\`, {
  displayMode: true,
});

<FormulaBlock
  aria-label="Pythagorean theorem"
  className="w-full max-w-120"
  dangerouslySetInnerHTML={{ __html: PYTHAGORAS }}
/>`

export function FormulaPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Formula playground preview"
      language="tsx"
      code={code}
      preview={
        <FormulaBlock
          aria-label="Pythagorean theorem"
          className="w-full max-w-120"
          dangerouslySetInnerHTML={{ __html: PYTHAGORAS }}
        />
      }
    />
  )
}
