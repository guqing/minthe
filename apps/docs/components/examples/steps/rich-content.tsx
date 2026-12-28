"use client";

import { Steps } from "@minthe-ui/ui/steps";

type IconProps = { children: React.ReactNode; className?: string };

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
);

const Terminal = () => (
  <Icon>
    <path d="M2.75 4.5 6.25 8l-3.5 3.5M8 12h5.25" />
  </Icon>
);

const Upload = () => (
  <Icon>
    <path d="M8 10.5V3M5 5.75l3-3 3 3M3 13h10" />
  </Icon>
);

const RichContentExample = () => (
  <Steps.Root className="w-full max-w-80">
    <Steps.Item>
      <Steps.Marker>
        <Terminal />
      </Steps.Marker>
      <Steps.Content>
        <Steps.Title>
          <h3 id="install-the-cli">Install the CLI</h3>
        </Steps.Title>
        <p>Run this in your terminal.</p>
        <pre className="mt-2 rounded-6 bg-surface-main-surface-sunken-1 p-3 text-13-mono text-text-main-strong">
          npm i -g mint
        </pre>
      </Steps.Content>
    </Steps.Item>
    <Steps.Item>
      <Steps.Marker>
        <Upload />
      </Steps.Marker>
      <Steps.Content>
        <Steps.Title>
          <h3 id="deploy-your-docs">Deploy your docs</h3>
        </Steps.Title>
        <Steps.Description>Push to main to go live.</Steps.Description>
      </Steps.Content>
    </Steps.Item>
  </Steps.Root>
);

export default RichContentExample;