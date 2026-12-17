"use client";

import {
  Prompt,
  PromptActions,
  PromptBody,
  PromptCopied,
  PromptCopiedIcon,
  PromptCopy,
  PromptCopyIcon,
  PromptCopyLabel,
  PromptHeader,
  PromptTitle,
} from "@minthe/ui/prompt";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const Clipboard = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M5.83 3.17H3.83C3.47 3.17 3.17 3.47 3.17 3.83V13.5C3.17 13.87 3.47 14.17 3.83 14.17H12.17C12.53 14.17 12.83 13.87 12.83 13.5V3.83C12.83 3.47 12.53 3.17 12.17 3.17H10.17"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M5.83 2.5C5.83 2.13 6.13 1.83 6.5 1.83H9.5C9.87 1.83 10.17 2.13 10.17 2.5V4.17C10.17 4.53 9.87 4.83 9.5 4.83H6.5C6.13 4.83 5.83 4.53 5.83 4.17V2.5Z"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const Check = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M2.44 8.44L5.78 11.78L13.56 4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const PROMPT = "Review this page and suggest a shorter title.";

const code = [
  'import { Prompt, PromptActions, PromptBody, PromptCopied, PromptCopiedIcon, PromptCopy, PromptCopyIcon, PromptCopyLabel, PromptHeader, PromptTitle } from "@minthe/ui/prompt"',
  "",
  "const Clipboard = () => (",
  "  <svg",
  '    aria-hidden="true"',
  '    fill="none"',
  '    height="16"',
  '    viewBox="0 0 16 16"',
  '    width="16"',
  "  >",
  '    <path',
  '      d="M5.83 3.17H3.83C3.47 3.17 3.17 3.47 3.17 3.83V13.5C3.17 13.87 3.47 14.17 3.83 14.17H12.17C12.53 14.17 12.83 13.87 12.83 13.5V3.83C12.83 3.47 12.53 3.17 12.17 3.17H10.17"',
  '      stroke="currentColor"',
  '      strokeLinecap="square"',
  '      strokeLinejoin="round"',
  '      strokeWidth="1.5"',
  "    />",
  '    <path',
  '      d="M5.83 2.5C5.83 2.13 6.13 1.83 6.5 1.83H9.5C9.87 1.83 10.17 2.13 10.17 2.5V4.17C10.17 4.53 9.87 4.83 9.5 4.83H6.5C6.13 4.83 5.83 4.53 5.83 4.17V2.5Z"',
  '      stroke="currentColor"',
  '      strokeLinecap="square"',
  '      strokeLinejoin="round"',
  '      strokeWidth="1.5"',
  "    />",
  "  </svg>",
  ");",
  "",
  "const Check = () => (",
  "  <svg",
  '    aria-hidden="true"',
  '    fill="none"',
  '    height="16"',
  '    viewBox="0 0 16 16"',
  '    width="16"',
  "  >",
  '    <path',
  '      d="M2.44 8.44L5.78 11.78L13.56 4"',
  '      stroke="currentColor"',
  '      strokeLinecap="round"',
  '      strokeLinejoin="round"',
  '      strokeWidth="1.5"',
  "    />",
  "  </svg>",
  ");",
  "",
  `<Prompt className="w-full max-w-120" value="${PROMPT}">`,
  "  <PromptHeader>",
  "    <PromptTitle>Review this page</PromptTitle>",
  "    <PromptActions>",
  "      <PromptCopy>",
  "        <PromptCopyIcon><Clipboard /></PromptCopyIcon>",
  "        <PromptCopiedIcon><Check /></PromptCopiedIcon>",
  "        <PromptCopyLabel>Copy prompt</PromptCopyLabel>",
  "        <PromptCopied>Copied</PromptCopied>",
  "      </PromptCopy>",
  "    </PromptActions>",
  "  </PromptHeader>",
  "  <PromptBody />",
  "</Prompt>",
].join("\n");

export function PromptPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Prompt playground preview"
      code={code}
      preview={
        <Prompt className="w-full max-w-120" value={PROMPT}>
          <PromptHeader>
            <PromptTitle>Review this page</PromptTitle>
            <PromptActions>
              <PromptCopy>
                <PromptCopyIcon>
                  <Clipboard />
                </PromptCopyIcon>
                <PromptCopiedIcon>
                  <Check />
                </PromptCopiedIcon>
                <PromptCopyLabel>Copy prompt</PromptCopyLabel>
                <PromptCopied>Copied</PromptCopied>
              </PromptCopy>
            </PromptActions>
          </PromptHeader>
          <PromptBody />
        </Prompt>
      }
    />
  );
}
