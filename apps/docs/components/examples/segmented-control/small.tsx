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

const Grid = () => (
  <Icon>
    <rect height="4" rx="1" width="4" x="2.75" y="2.75" />
    <rect height="4" rx="1" width="4" x="9.25" y="2.75" />
    <rect height="4" rx="1" width="4" x="2.75" y="9.25" />
    <rect height="4" rx="1" width="4" x="9.25" y="9.25" />
  </Icon>
);

const ListIcon = () => (
  <Icon>
    <path d="M6 4h7.25M6 8h7.25M6 12h7.25" />
    <circle cx="3" cy="4" fill="currentColor" r="1" stroke="none" />
    <circle cx="3" cy="8" fill="currentColor" r="1" stroke="none" />
    <circle cx="3" cy="12" fill="currentColor" r="1" stroke="none" />
  </Icon>
);

const SmallExample = () => (
  <SegmentedControl aria-label="Layout" defaultValue="list" size="small">
    <SegmentedControlItem iconLeft={<ListIcon />} value="list">
      List
    </SegmentedControlItem>
    <SegmentedControlItem iconLeft={<Grid />} value="grid">
      Grid
    </SegmentedControlItem>
  </SegmentedControl>
);

export default SmallExample;
