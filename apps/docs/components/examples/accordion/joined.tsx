"use client"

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
} from "@minthe/ui/accordion"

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

export function AccordionJoinedDemo() {
  return (
    <Accordion
      className="w-full max-w-120"
      defaultValue={["previews"]}
      multiple
      side="end"
      size="base"
      variant="joined"
    >
      {QUESTIONS.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionHeader>
            <AccordionTrigger>
              <AccordionIndicator>
                <AccordionExpandIcon>
                  <Plus />
                </AccordionExpandIcon>
                <AccordionCollapseIcon>
                  <Minus />
                </AccordionCollapseIcon>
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
