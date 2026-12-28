"use client";

import { useState } from "react";
import {
  Quote,
  QuoteAttribution,
  QuoteMark,
  QuoteText,
  type QuoteVariant,
} from "@minthe-ui/ui/quote";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const VARIANTS: QuoteVariant[] = ["rule", "card", "plain"];

function MarkIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
    >
      <path
        d="M14.59 15.83C16.64 15.83 18.33 14.21 18.33 12.17C18.33 10.13 16.64 8.51 14.59 8.51C13.81 8.51 13.08 8.74 12.48 9.15C12.65 8.7 12.86 8.31 13.12 7.95C13.85 6.95 14.93 6.19 16.27 5.32C16.56 5.13 16.64 4.74 16.45 4.45C16.26 4.16 15.88 4.08 15.59 4.27C14.26 5.13 12.99 6 12.11 7.22C11.21 8.46 10.74 10.02 10.85 12.19C10.86 14.22 12.55 15.83 14.59 15.83Z"
        fill="currentColor"
      />
      <path
        d="M5.43 15.83C7.48 15.83 9.17 14.21 9.17 12.17C9.17 10.13 7.48 8.51 5.43 8.51C4.64 8.51 3.91 8.74 3.31 9.15C3.48 8.7 3.7 8.31 3.96 7.95C4.69 6.95 5.76 6.19 7.1 5.32C7.39 5.13 7.47 4.74 7.29 4.45C7.1 4.16 6.71 4.08 6.42 4.27C5.09 5.13 3.83 6 2.94 7.22C2.04 8.46 1.57 10.02 1.68 12.19C1.69 14.22 3.38 15.83 5.43 15.83Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function QuotePlayground() {
  const [variant, setVariant] = useState<QuoteVariant>("rule");
  const [mark, setMark] = useState(false);
  const [attribution, setAttribution] = useState(true);

  const code = [
    'import { Quote, QuoteAttribution, QuoteText } from "@minthe-ui/ui/quote"',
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
          {mark ? (
            <QuoteMark>
              <MarkIcon />
            </QuoteMark>
          ) : null}
          <QuoteText>Our docs are the first thing customers mention.</QuoteText>
          {attribution ? (
            <QuoteAttribution>Maya Chen, Acme</QuoteAttribution>
          ) : null}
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
        {
          type: "switch",
          label: "mark",
          checked: mark,
          onChange: setMark,
        },
        {
          type: "switch",
          label: "attribution",
          checked: attribution,
          onChange: setAttribution,
        },
      ]}
    />
  );
}
