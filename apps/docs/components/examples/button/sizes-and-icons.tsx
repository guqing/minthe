"use client"

import { Button } from "@minthe-ui/ui/button";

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

const ArrowUpRight = () => (
  <Icon>
    <path d="M5 11 11 5M6 5h5v5" />
  </Icon>
);

const Dots = () => (
  <Icon>
    <path d="M8 8.67C8.37 8.67 8.67 8.37 8.67 8C8.67 7.63 8.37 7.33 8 7.33C7.63 7.33 7.33 7.63 7.33 8C7.33 8.37 7.63 8.67 8 8.67Z" />
    <path d="M13.5 8.67C13.87 8.67 14.17 8.37 14.17 8C14.17 7.63 13.87 7.33 13.5 7.33C13.13 7.33 12.83 7.63 12.83 8C12.83 8.37 13.13 8.67 13.5 8.67Z" />
    <path d="M2.5 8.67C2.87 8.67 3.17 8.37 3.17 8C3.17 7.63 2.87 7.33 2.5 7.33C2.13 7.33 1.83 7.63 1.83 8C1.83 8.37 2.13 8.67 2.5 8.67Z" />
  </Icon>
);

const Plus = () => (
  <Icon>
    <path d="M8 4.5V8M8 8V11.5M8 8H4.5M8 8H11.5" />
  </Icon>
);

const SizesAndIconsExample = () => (
  <div className="flex flex-col items-start gap-3 max-sm:items-center">
    <div className="flex flex-wrap items-center gap-2 max-sm:justify-center">
      <Button iconLeft={<Plus />} size="base" variant="secondary">
        New page
      </Button>
      <Button iconRight={<ArrowUpRight />} size="base" variant="secondary">
        Open site
      </Button>
      <Button
        aria-label="More actions"
        iconLeft={<Dots />}
        shape="square"
        size="base"
        variant="secondary"
      />
    </div>
    <div className="flex flex-wrap items-center gap-2 max-sm:justify-center">
      <Button iconLeft={<Plus />} size="small" variant="secondary">
        New page
      </Button>
      <Button iconRight={<ArrowUpRight />} size="small" variant="secondary">
        Open site
      </Button>
      <Button
        aria-label="More actions"
        iconLeft={<Dots />}
        shape="square"
        size="small"
        variant="secondary"
      />
    </div>
  </div>
);

export default SizesAndIconsExample;
