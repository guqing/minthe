"use client"

import { useState } from "react"
import {
  Accordion,
  AccordionCollapseIcon,
  AccordionExpandIcon,
  AccordionHeader,
  AccordionIndicator,
  AccordionItem,
  AccordionPanel,
  AccordionTitle,
  AccordionTrigger,
  type AccordionIndicatorRotation,
  type AccordionSide,
  type AccordionSize,
  type AccordionVariant,
} from "@minthe/ui/accordion"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const ITEMS = [
  {
    answer:
      "Yes. Mintlify creates a private repository for you, and you can connect one later.",
    question: "Can I skip connecting a Git provider?",
    value: "git",
  },
  {
    answer: "Yes. Every push to a branch creates a new preview deployment.",
    question: "Do previews update on every push?",
    value: "previews",
  },
  {
    answer:
      "Yes. Add a CNAME record and set the domain in your site settings.",
    question: "Can I use my own domain?",
    value: "domain",
  },
]

const ChevronRight = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M6 2.67 10.86 7.53a.67.67 0 0 1 0 .94L6 13.33"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

const ChevronDown = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M3.33 6 7.53 10.2a.67.67 0 0 0 .94 0L12.67 6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

const Plus = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M8 3.5V8M8 8V12.5M8 8H3.5M8 8H12.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
)

const Minus = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M3.5 8H12.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
)

const chevronRightHelper = `const ChevronRight = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M6 2.67 10.86 7.53a.67.67 0 0 1 0 .94L6 13.33"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);`

const chevronDownHelper = `const ChevronDown = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M3.33 6 7.53 10.2a.67.67 0 0 0 .94 0L12.67 6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);`

const plusHelper = `const Plus = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M8 3.5V8M8 8V12.5M8 8H3.5M8 8H12.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);`

const minusHelper = `const Minus = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M3.5 8H12.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);`

function buildCode({
  variant,
  size,
  side,
  icon,
}: {
  variant: AccordionVariant
  size: AccordionSize
  side: AccordionSide
  icon: string
}) {
  const plusMinus = icon === "plus and minus"
  const imports = [
    "Accordion",
    ...(plusMinus ? ["AccordionCollapseIcon", "AccordionExpandIcon"] : []),
    "AccordionHeader",
    "AccordionIndicator",
    "AccordionItem",
    "AccordionPanel",
    "AccordionTitle",
    "AccordionTrigger",
  ]
  const indicator = plusMinus
    ? [
        "        <AccordionIndicator>",
        "          <AccordionExpandIcon>",
        "            <Plus />",
        "          </AccordionExpandIcon>",
        "          <AccordionCollapseIcon>",
        "            <Minus />",
        "          </AccordionCollapseIcon>",
        "        </AccordionIndicator>",
      ].join("\n")
    : `        <AccordionIndicator${side === "end" ? " rotation={180}" : ""}><${side === "end" ? "ChevronDown" : "ChevronRight"} /></AccordionIndicator>`

  return [
    `import { ${imports.join(", ")} } from "@minthe/ui/accordion";`,
    "",
    plusMinus
      ? plusHelper
      : side === "end"
        ? chevronDownHelper
        : chevronRightHelper,
    ...(plusMinus ? ["", minusHelper] : []),
    "",
    `<Accordion defaultValue={["git"]} size="${size}"${side === "start" ? "" : ` side="${side}"`} variant="${variant}">`,
    '  <AccordionItem value="git">',
    "    <AccordionHeader>",
    "      <AccordionTrigger>",
    indicator,
    "        <AccordionTitle>Can I skip connecting a Git provider?</AccordionTitle>",
    "      </AccordionTrigger>",
    "    </AccordionHeader>",
    "    <AccordionPanel>Yes. Mintlify creates a private repository for you.</AccordionPanel>",
    "  </AccordionItem>",
    "</Accordion>",
  ].join("\n")
}

export function AccordionPlayground() {
  const [variant, setVariant] = useState<AccordionVariant>("filled")
  const [size, setSize] = useState<AccordionSize>("base")
  const [side, setSide] = useState<AccordionSide>("start")
  const [icon, setIcon] = useState("chevron")
  const [multiple, setMultiple] = useState(false)

  const rotation: AccordionIndicatorRotation = side === "end" ? 180 : 90

  return (
    <PlaygroundPanel
      ariaLabel="Accordion playground preview"
      language="tsx"
      code={buildCode({ variant, size, side, icon })}
      preview={
        <Accordion
          key={`${variant}-${size}-${side}-${icon}`}
          className="w-full max-w-120"
          defaultValue={["git"]}
          multiple={multiple}
          size={size}
          side={side}
          variant={variant}
        >
          {ITEMS.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionHeader>
                <AccordionTrigger>
                  <AccordionIndicator rotation={rotation}>
                    {icon === "plus and minus" ? (
                      <>
                        <AccordionExpandIcon>
                          <Plus />
                        </AccordionExpandIcon>
                        <AccordionCollapseIcon>
                          <Minus />
                        </AccordionCollapseIcon>
                      </>
                    ) : side === "end" ? (
                      <ChevronDown />
                    ) : (
                      <ChevronRight />
                    )}
                  </AccordionIndicator>
                  <AccordionTitle>{item.question}</AccordionTitle>
                </AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>{item.answer}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: [
            { label: "simple", value: "simple" },
            { label: "filled", value: "filled" },
            { label: "joined", value: "joined" },
          ],
          onChange: (value) => setVariant(value as AccordionVariant),
        },
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "small", value: "small" },
            { label: "base", value: "base" },
          ],
          onChange: (value) => setSize(value as AccordionSize),
        },
        {
          type: "segmented",
          label: "side",
          value: side,
          options: [
            { label: "start", value: "start" },
            { label: "end", value: "end" },
          ],
          onChange: (value) => setSide(value as AccordionSide),
        },
        {
          type: "segmented",
          label: "icon",
          value: icon,
          options: [
            { label: "chevron", value: "chevron" },
            { label: "plus and minus", value: "plus and minus" },
          ],
          onChange: setIcon,
        },
        {
          type: "switch",
          label: "multiple",
          checked: multiple,
          onChange: setMultiple,
        },
      ]}
    />
  )
}
