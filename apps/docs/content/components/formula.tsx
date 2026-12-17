import { FormulaBlockDemo } from "@/components/examples/formula/block"
import { FormulaErrorDemo } from "@/components/examples/formula/error"
import { FormulaInlineDemo } from "@/components/examples/formula/inline"
import { exampleSources } from "@/components/examples/generated-sources"
import { FormulaPlayground } from "@/components/playgrounds/formula"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "formula",
  title: "Formula",
  description:
    "Layout for a math formula: Inline sits in a line of text, and Block is a card for display math. It has no math engine. Render TeX to markup with KaTeX, on the server or at MDX compile time, and pass the result as children.",
  group: "Components",
  playground: <FormulaPlayground />,
  examples: [
    {
      id: "inline",
      title: "Inline",
      description:
        "Render TeX with KaTeX and pass the markup to FormulaInline inside a sentence.",
      render: <FormulaInlineDemo />,
      code: exampleSources["formula/inline"],
    },
    {
      id: "block",
      title: "Block",
      description:
        "Display math in the docs card. The aria-label names the scroll area for keyboard users.",
      render: <FormulaBlockDemo />,
      code: exampleSources["formula/block"],
    },
    {
      id: "error",
      title: "Error",
      description:
        "When TeX fails to render, show the source with FormulaError and a hidden label.",
      render: <FormulaErrorDemo />,
      code: exampleSources["formula/error"],
    },
  ],
  anatomy: `<p>
  The energy is <FormulaInline dangerouslySetInnerHTML={{ __html: inline }} />.
</p>

<FormulaBlock aria-label="Formula" dangerouslySetInnerHTML={{ __html: display }} />

<FormulaError>
  <FormulaLabel>Invalid formula: </FormulaLabel>
  {source}
</FormulaError>

<FormulaText>1 base credit × 2 = 2 credits</FormulaText>`,
  keys: [
    {
      keys: "Tab",
      action: "Block is always a tab stop, so keyboard users can scroll a wide formula",
    },
    {
      keys: "aria-label",
      action: "On Block, names that stop as a group",
    },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Block",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  gotchas: [
    "Load katex.min.css yourself, only on pages with math: <link rel=\"stylesheet\" precedence=\"math\" href={href} />. Never import it from a Tailwind entry, which puts it on every page.",
    "Do not render an empty .katex element on a page without math; it fetches a font.",
    "Inline, Block, and Error set dir=\"ltr\", because KaTeX output reverses on an RTL page.",
    "An inline formula wraps after =, + and similar operators, like TeX. A tall one (stacked fraction) can still push the line height.",
    "FormulaError shows failed TeX in mono, destructive color, with a dashed underline. Its Label is visually hidden.",
    "FormulaText sets plain words in KaTeX's main face and size, for text beside formulas. It needs katex.min.css on the page.",
  ],
})
