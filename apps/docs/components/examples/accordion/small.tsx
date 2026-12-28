"use client"

import { Accordion } from "@minthe-ui/ui/accordion";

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
);

const QUESTIONS = [
  {
    answer: "No. You can connect the Git provider you already use.",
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
];

const SmallExample = () => (
  <Accordion.Root
    className="w-full max-w-120"
    defaultValue={["git"]}
    variant="simple"
  >
    {QUESTIONS.map((item) => (
      <Accordion.Item key={item.value} value={item.value}>
        <Accordion.Header>
          <Accordion.Trigger>
            <Accordion.Indicator>
              <ChevronRight />
            </Accordion.Indicator>
            <Accordion.Title>{item.question}</Accordion.Title>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>{item.answer}</Accordion.Panel>
      </Accordion.Item>
    ))}
  </Accordion.Root>
);

export default SmallExample;
