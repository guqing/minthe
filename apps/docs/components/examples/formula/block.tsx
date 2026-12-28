"use client"

import { Formula } from "@minthe-ui/ui/formula";
import { renderToString } from "katex";

import { KatexStyles } from "../katex-styles";

const QUADRATIC = renderToString(
  String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
  { displayMode: true }
);

const BlockExample = () => (
  <>
    <KatexStyles />
    <Formula.Block
      aria-label="Quadratic formula"
      className="w-full max-w-120"
      dangerouslySetInnerHTML={{ __html: QUADRATIC }}
    />
  </>
);

export default BlockExample;
