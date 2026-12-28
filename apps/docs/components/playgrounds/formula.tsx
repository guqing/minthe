"use client"

import { FormulaBlock } from "@minthe-ui/ui/formula"
import { renderToString } from "katex"
import { KatexStyles } from "@/components/examples/katex-styles"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const PYTHAGORAS = renderToString(String.raw`a^2 + b^2 = c^2`, {
  displayMode: true,
})

const code = `import { FormulaBlock } from "@minthe-ui/ui/formula";
import { renderToString } from "katex";

import { KatexStyles } from "./katex-styles";

const PYTHAGORAS = renderToString(String.raw\`a^2 + b^2 = c^2\`, {
  displayMode: true,
});

const FormulaExample = () => (
  <>
    <KatexStyles />
    <FormulaBlock
      aria-label="Pythagorean theorem"
      className="w-full max-w-120"
      dangerouslySetInnerHTML={{ __html: PYTHAGORAS }}
    />
  </>
);

export default FormulaExample;`

export function FormulaPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Formula demo"
      language="tsx"
      code={code}
      preview={
        <>
          <KatexStyles />
          <FormulaBlock
            aria-label="Pythagorean theorem"
            className="w-full max-w-120"
            dangerouslySetInnerHTML={{ __html: PYTHAGORAS }}
          />
        </>
      }
    />
  )
}
