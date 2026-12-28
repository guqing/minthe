"use client"

import { Formula } from "@minthe-ui/ui/formula";
import { renderToString } from "katex";

import { KatexStyles } from "../katex-styles";

const ENERGY = renderToString(String.raw`E = mc^2`);

const InlineExample = () => (
  <p className="max-w-120 text-15-regular text-text-main-base">
    <KatexStyles />
    Mass and energy are related by{" "}
    <span className="whitespace-nowrap">
      <Formula.Inline dangerouslySetInnerHTML={{ __html: ENERGY }} />.
    </span>
  </p>
);

export default InlineExample;
