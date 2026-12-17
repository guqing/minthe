"use client"

import {
  Accordion,
  AccordionHeader,
  AccordionIndicator,
  AccordionItem,
  AccordionPanel,
  AccordionTitle,
  AccordionTrigger,
} from "@minthe/ui/accordion"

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

const QUESTIONS = [
  {
    answer: "No. Mintlify can host the repository for you.",
    question: "Do I need a Git provider?",
    value: "git",
  },
  {
    answer: "Yes. Every push builds a new preview.",
    question: "Do previews update on push?",
    value: "previews",
  },
  {
    answer: "Yes. Add it under Settings.",
    question: "Can I use my own domain?",
    value: "domain",
  },
]

export function AccordionSmallDemo() {
  return (
    <Accordion
      className="w-full max-w-120"
      defaultValue={["git"]}
      variant="simple"
    >
      {QUESTIONS.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionHeader>
            <AccordionTrigger>
              <AccordionIndicator>
                <ChevronRight />
              </AccordionIndicator>
              <AccordionTitle>{item.question}</AccordionTitle>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>{item.answer}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
