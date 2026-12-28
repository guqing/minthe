"use client";

import { Prompt } from "@minthe-ui/ui/prompt";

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

const Plus = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M8 4.5V8M8 8V11.5M8 8H4.5M8 8H11.5"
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
      d="M4.5 8H11.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);

const PROMPT = `Publish my docs to a live site.
1. Install the mint CLI.
2. Run mint init in my docs folder.
3. Run mint dev and check the preview.
4. Fix any broken links.
5. Push and send me the live URL.`;

const BodyExample = () => (
  <Prompt.Root className="w-full max-w-120" value={PROMPT}>
    <Prompt.Header>
      <Prompt.Title>Publish my docs</Prompt.Title>
      <Prompt.Actions>
        <Prompt.Copy>
          <Prompt.CopyIcon>
            <Clipboard />
          </Prompt.CopyIcon>
          <Prompt.CopiedIcon>
            <Check />
          </Prompt.CopiedIcon>
          <Prompt.CopyLabel>Copy prompt</Prompt.CopyLabel>
          <Prompt.Copied>Copied</Prompt.Copied>
        </Prompt.Copy>
      </Prompt.Actions>
    </Prompt.Header>
    <Prompt.Body />
    <Prompt.Expand>
      <Prompt.ExpandIcon>
        <Plus />
      </Prompt.ExpandIcon>
      <Prompt.CollapseIcon>
        <Minus />
      </Prompt.CollapseIcon>
      <Prompt.ExpandLabel>
        Show all{" "}
        <Prompt.ExpandDetail>
          <Prompt.LineCount /> lines
        </Prompt.ExpandDetail>
      </Prompt.ExpandLabel>
      <Prompt.CollapseLabel>Show less</Prompt.CollapseLabel>
    </Prompt.Expand>
  </Prompt.Root>
);

export default BodyExample;