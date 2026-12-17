"use client"

import { SegmentedControl, SegmentedControlItem } from "@minthe/ui/segmented-control";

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

const Monitor = () => (
  <Icon>
    <rect height="8.5" rx="1.5" width="12" x="2" y="2.75" />
    <path d="M5.5 13.25h5M8 11.25v2" />
  </Icon>
);

const Moon = () => (
  <Icon>
    <path d="M13.25 9.3A5.5 5.5 0 0 1 6.7 2.75 5.5 5.5 0 1 0 13.25 9.3Z" />
  </Icon>
);

const Sun = () => (
  <Icon>
    <circle cx="8" cy="8" r="2.75" />
    <path d="M8 1.75v1.25M8 13v1.25M1.75 8H3M13 8h1.25M3.6 3.6l.9.9M11.5 11.5l.9.9M12.4 3.6l-.9.9M4.5 11.5l-.9.9" />
  </Icon>
);

const IconOnlyExample = () => (
  <SegmentedControl aria-label="Theme" defaultValue="system">
    <SegmentedControlItem
      aria-label="Light"
      iconLeft={<Sun />}
      value="light"
    />
    <SegmentedControlItem aria-label="Dark" iconLeft={<Moon />} value="dark" />
    <SegmentedControlItem
      aria-label="System"
      iconLeft={<Monitor />}
      value="system"
    />
  </SegmentedControl>
);

export default IconOnlyExample;
