"use client"

import { Accordion } from "@minthe-ui/ui/accordion";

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
);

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

const JoinedExample = () => (
  <Accordion.Root
    className="w-full max-w-120"
    defaultValue={["previews"]}
    multiple
    side="end"
    size="base"
    variant="joined"
  >
    {QUESTIONS.map((item) => (
      <Accordion.Item key={item.value} value={item.value}>
        <Accordion.Header>
          <Accordion.Trigger>
            <Accordion.Indicator>
              <Accordion.ExpandIcon>
                <Plus />
              </Accordion.ExpandIcon>
              <Accordion.CollapseIcon>
                <Minus />
              </Accordion.CollapseIcon>
            </Accordion.Indicator>
            <Accordion.Title>{item.question}</Accordion.Title>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>{item.answer}</Accordion.Panel>
      </Accordion.Item>
    ))}
  </Accordion.Root>
);

export default JoinedExample;
