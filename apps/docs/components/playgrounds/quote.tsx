"use client";

import { useState } from "react";
import {
  Quote,
  QuoteAttribution,
  QuoteText,
  type QuoteVariant,
} from "@minthe/ui/quote";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const VARIANTS: QuoteVariant[] = ["rule", "card", "plain"];

export function QuotePlayground() {
  const [variant, setVariant] = useState<QuoteVariant>("rule");

  const code = [
    'import { Quote, QuoteAttribution, QuoteText } from "@minthe/ui/quote"',
    "",
    `<Quote variant="${variant}">`,
    "  <QuoteText>",
    "    Our docs are the first thing customers mention.",
    "  </QuoteText>",
    "  <QuoteAttribution>Maya Chen, Acme</QuoteAttribution>",
    "</Quote>",
  ].join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="Quote playground preview"
      code={code}
      preview={
        <Quote className="w-full max-w-120" variant={variant}>
          <QuoteText>Our docs are the first thing customers mention.</QuoteText>
          <QuoteAttribution>Maya Chen, Acme</QuoteAttribution>
        </Quote>
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: VARIANTS.map((value) => ({ label: value, value })),
          onChange: (value) => setVariant(value as QuoteVariant),
        },
      ]}
    />
  );
}
