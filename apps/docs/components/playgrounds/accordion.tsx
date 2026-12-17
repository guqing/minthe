"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@minthe/ui/accordion";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const items = [
  {
    value: "getting-started",
    trigger: "What is Minthe?",
    content:
      "Minthe is the shadcn component library for the Mentha design system.",
  },
  {
    value: "installation",
    trigger: "How do I install a component?",
    content:
      "Run the shadcn add command for the component slug, then import it from @minthe/ui.",
  },
  {
    value: "theming",
    trigger: "Can I customize the colors?",
    content:
      "Override the semantic tokens in your theme stylesheet instead of restyling individual parts.",
  },
];

export function AccordionPlayground() {
  const [multiple, setMultiple] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [openFirst, setOpenFirst] = useState(true);

  const code = [
    "<Accordion",
    '  className="w-full max-w-lg"',
    multiple ? "  multiple" : null,
    disabled ? "  disabled" : null,
    openFirst ? '  defaultValue={["getting-started"]}' : null,
    ">",
    ...items.flatMap((item) => [
      `  <AccordionItem value="${item.value}">`,
      "    <AccordionHeader>",
      `      <AccordionTrigger>${item.trigger}</AccordionTrigger>`,
      "    </AccordionHeader>",
      `    <AccordionContent>${item.content}</AccordionContent>`,
      "  </AccordionItem>",
    ]),
    "</Accordion>",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Accordion
          key={`${multiple}-${disabled}-${openFirst}`}
          multiple={multiple}
          disabled={disabled}
          defaultValue={openFirst ? ["getting-started"] : undefined}
          className="w-full max-w-lg"
        >
          {items.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionHeader>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
              </AccordionHeader>
              <AccordionContent>{item.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      }
      controls={[
        {
          type: "switch",
          label: "multiple",
          checked: multiple,
          onChange: setMultiple,
        },
        {
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
        {
          type: "switch",
          label: "defaultOpen",
          checked: openFirst,
          onChange: setOpenFirst,
        },
      ]}
    />
  );
}
