"use client"

import { Avatar } from "@minthe-ui/ui/avatar";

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

const User = () => (
  <Icon>
    <circle cx="8" cy="5.25" r="2.5" />
    <path d="M2.75 13.5a5.25 5.25 0 0 1 10.5 0" />
  </Icon>
);

const PHOTO =
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=128&h=128&fit=crop&dpr=2&q=80";

const ContentExample = () => (
  <div className="flex items-center gap-3">
    <Avatar.Root aria-label="Luna" size={40}>
      <Avatar.Image src={PHOTO} />
      <Avatar.Fallback>Luna</Avatar.Fallback>
    </Avatar.Root>
    <Avatar.Root aria-label="Grace Hopper" size={40}>
      <Avatar.Fallback>Grace Hopper</Avatar.Fallback>
    </Avatar.Root>
    <Avatar.Root aria-label="Guest" size={40}>
      <Avatar.Fallback>
        <User />
      </Avatar.Fallback>
    </Avatar.Root>
    <Avatar.Root aria-label="Acme docs" seed="acme-docs" size={40}>
      <Avatar.Fallback>Acme docs</Avatar.Fallback>
    </Avatar.Root>
  </div>
);

export default ContentExample;
