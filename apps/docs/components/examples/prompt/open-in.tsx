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

const ChevronGrabberVertical = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M5.33 6 8 3.33 10.67 6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M5.33 10 8 12.67 10.67 10"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const Claude = () => (
  <svg
    aria-hidden="true"
    fill="currentColor"
    fillRule="evenodd"
    height="16"
    viewBox="0 0 256 257"
    width="16"
  >
    <path d="m50.23 170.32 50.36-28.260.84-2.46-0.84-1.36h-2.46l-8.43-0.52-28.77-0.78-24.95-1.04-24.18-1.3-6.09-1.3L0 125.8l0.58-3.76 5.12-3.43 7.320.65 16.2 1.1 24.3 1.69 17.63 1.04 26.12 2.72h4.15l0.58-1.69-1.43-1.04-1.1-1.04-25.15-17.05-27.22-18.02-14.26-10.37-7.71-5.25-3.89-4.92-1.69-10.76 7-7.71 9.40.65 2.40.65 9.53 7.32 20.35 15.75L94.82 91.9l3.89 3.24 1.55-1.10.2-0.78-1.75-2.92-14.45-26.12-15.43-26.57-6.87-11.02-1.81-6.61c-0.65-2.72-1.1-4.99-1.1-7.78l7.97-10.82L71.42 0 82.05 1.43l4.47 3.89 6.61 15.1 10.69 23.79 16.59 32.34 4.86 9.59 2.59 8.880.97 2.72h1.69v-1.56l1.36-18.21 2.53-22.36 2.46-28.780.84-8.1 4.02-9.72 7.97-5.25 6.22 2.98 5.12 7.32-0.71 4.73-3.05 19.77-5.96 30.98-3.89 20.74h2.27l2.59-2.59 10.5-13.93 17.63-22.04 7.78-8.75 9.07-9.66 5.83-4.6h11.02l8.1 12.05-3.63 12.44-11.34 14.39-9.4 12.18-13.48 18.15-8.43 14.520.78 1.17 2.01-0.19 30.46-6.48 16.46-2.98 19.64-3.37 8.88 4.150.97 4.21-3.5 8.62-21 5.18-24.63 4.93-36.68 8.69-0.450.320.520.65 16.53 1.55 7.070.39h17.3l32.21 2.4 8.43 5.57 5.05 6.8-0.84 5.18-12.96 6.61-17.5-4.15-40.83-9.72-14-3.5h-1.94v1.17l11.67 11.41 21.39 19.31 26.77 24.89 1.36 6.16-3.43 4.86-3.63-0.52-23.53-17.69-9.07-7.97-20.55-17.3h-1.36v1.81l4.73 6.93 25.02 37.59 1.3 11.54-1.81 3.76-6.48 2.27-7.13-1.3-14.65-20.54-15.1-23.14-12.19-20.74-1.490.84-7.19 77.45-3.37 3.95-7.78 2.98-6.48-4.92-3.44-7.97 3.44-15.75 4.15-20.54 3.37-16.33 3.05-20.29 1.81-6.74-0.13-0.45-1.490.19-15.29 21-23.27 31.43-18.41 19.7-4.41 1.75-7.65-3.950.71-7.06 4.28-6.29 25.47-32.41 15.36-20.09 9.92-11.6-0.07-1.69h-0.58L44.07 198.12l-12.05 1.55-5.18-4.860.65-7.97 2.46-2.59 20.35-14-0.060.07Z" />
  </svg>
);

const OpenAi = () => (
  <svg
    aria-hidden="true"
    fill="currentColor"
    fillRule="evenodd"
    height="16"
    viewBox="0 0 24 24"
    width="16"
  >
    <path d="M21.55 10a5.42 5.42 0 00-0.48-4.5c-1.22-2.09-3.66-3.17-6.05-2.66A5.59 5.59 0 10.83 1C8.390.99 6.22 2.55 5.47 4.84A5.55 5.55 0 1.76 7.5a5.49 5.49 0 0.69 6.5 5.42 5.42 0 0.48 4.5c1.22 2.09 3.66 3.17 6.05 2.66A5.59 5.59 0 13.17 23c2.440.01 4.61-1.55 5.36-3.84a5.55 5.55 0 3.71-2.66 5.49 5.49 0 00-0.69-6.5v0zm-8.38 11.56a4.2 4.2 0 01-2.67-0.95c0.03-0.020.09-0.050.13-0.07l4.44-2.53a0.710.71 0 0.36-0.62v-6.18l1.88 1.07c0.020.010.030.030.040.05v5.12c0 2.27-1.87 4.12-4.17 4.12zM4.19 17.78a4.06 4.06 0 01-0.5-2.76c0.030.020.090.060.130.08l4.44 2.53c0.230.130.50.130.73 0l5.42-3.09v2.14a0.070.07 0 01-0.030.06L9.9 19.29c-2 1.14-4.550.46-5.71-1.51h0zM3.02 8.22A4.15 4.15 0 15.2 6.41l00.15v5.06a0.710.71 0 0.360.62l5.42 3.09-1.88 1.07a0.070.07 0 01-0.060.01l-4.49-2.56c-2-1.14-2.68-3.66-1.53-5.63h0zm15.42 3.54l-5.42-3.09L14.9 7.6a0.070.07 0 1.06-0.01l4.49 2.56c2 1.14 2.68 3.66 1.53 5.63a4.16 4.16 0 01-2.17 1.81V12.38a0.710.71 0 00-0.36-0.62zm1.87-2.77a6.04 6.04 0 00-0.13-0.08l-4.44-2.53a0.730.73 0 00-0.73 0l-5.42 3.09V7.33a0.070.07 0 1.03-0.06L14.1 4.71c2-1.14 4.55-0.46 5.71 1.510.490.830.66 1.810.5 2.76h0zm-11.74 3.81l-1.88-1.07a0.070.07 0 01-0.04-0.05V6.56c0-2.28 1.87-4.12 4.18-4.120.98 0 1.920.34 2.670.95-0.030.02-0.090.05-0.130.07l-4.44 2.53a0.710.71 0 00-0.360.62l0 6.17v0zm1.02-2.17L12 9.25l2.41 1.38v2.75L12 14.75l-2.42-1.38v-2.75z" />
  </svg>
);

const CursorLogo = () => (
  <svg
    aria-hidden="true"
    fill="currentColor"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path d="M14.47 3.95L8.32 0.4C8.22 0.34 8.11 0.31 8 0.31C7.89 0.31 7.78 0.34 7.68 0.4L1.52 3.95C1.44 4 1.37 4.07 1.33 4.15C1.28 4.23 1.25 4.32 1.25 4.42V11.58C1.25 11.68 1.28 11.77 1.33 11.85C1.37 11.93 1.44 12 1.52 12.05L7.68 15.6C7.78 15.66 7.89 15.69 8 15.69C8.11 15.69 8.22 15.66 8.32 15.6L14.47 12.05C14.56 12 14.62 11.94 14.67 11.85C14.72 11.77 14.74 11.68 14.74 11.58V4.42C14.74 4.32 14.72 4.23 14.67 4.15C14.62 4.07 14.56 4 14.47 3.95L14.47 3.95ZM14.09 4.71L8.14 15C8.1 15.07 8 15.04 8 14.96V8.22C8 8.15 7.98 8.09 7.95 8.03C7.91 7.97 7.87 7.92 7.81 7.89L1.97 4.52C1.9 4.48 1.93 4.38 2.01 4.38H13.9C14.07 4.38 14.17 4.56 14.09 4.71Z" />
  </svg>
);

const PROMPT = "Publish my docs with the mint CLI and send me the live URL.";

const OpenInExample = () => (
  <Prompt.Root className="w-full max-w-120" value={PROMPT}>
    <Prompt.Header>
      <Prompt.Title>Publish my docs</Prompt.Title>
      <Prompt.Actions>
        <Prompt.Group>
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
          <Prompt.Menu>
            <Prompt.MenuTrigger>
              <ChevronGrabberVertical />
              <Prompt.MenuLabel>More options</Prompt.MenuLabel>
            </Prompt.MenuTrigger>
            <Prompt.OpenIn provider="claude">
              <Claude />
              Open in Claude
            </Prompt.OpenIn>
            <Prompt.OpenIn provider="chatgpt">
              <OpenAi />
              Open in ChatGPT
            </Prompt.OpenIn>
            <Prompt.OpenIn provider="cursor">
              <CursorLogo />
              Open in Cursor
            </Prompt.OpenIn>
          </Prompt.Menu>
        </Prompt.Group>
      </Prompt.Actions>
    </Prompt.Header>
  </Prompt.Root>
);

export default OpenInExample;