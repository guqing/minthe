"use client"

import { Button } from "@minthe-ui/ui/button";
import { ButtonGroup } from "@minthe-ui/ui/button-group";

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

const ArrowLeft = () => (
  <Icon className="rtl:rotate-180">
    <path d="M13.25 8H2.75M7 3.75 2.75 8 7 12.25" />
  </Icon>
);

const ArrowRight = () => (
  <Icon className="rtl:rotate-180">
    <path d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" />
  </Icon>
);

const PaginationExample = () => (
  <div className="flex items-center gap-3">
    <span className="text-14-regular text-text-main-weak tabular-nums">
      1–20 of 148
    </span>
    <ButtonGroup>
      <Button
        aria-label="Previous page"
        disabled
        iconLeft={<ArrowLeft />}
        shape="square"
        size="base"
        variant="secondary"
      />
      <Button
        aria-label="Next page"
        iconLeft={<ArrowRight />}
        shape="square"
        size="base"
        variant="secondary"
      />
    </ButtonGroup>
  </div>
);

export default PaginationExample;
