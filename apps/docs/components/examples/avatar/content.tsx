"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@minthe/ui/avatar";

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
    <Avatar aria-label="Luna" size={40}>
      <AvatarImage src={PHOTO} />
      <AvatarFallback>Luna</AvatarFallback>
    </Avatar>
    <Avatar aria-label="Grace Hopper" size={40}>
      <AvatarFallback>Grace Hopper</AvatarFallback>
    </Avatar>
    <Avatar aria-label="Guest" size={40}>
      <AvatarFallback>
        <User />
      </AvatarFallback>
    </Avatar>
    <Avatar aria-label="Acme docs" seed="acme-docs" size={40}>
      <AvatarFallback>Acme docs</AvatarFallback>
    </Avatar>
  </div>
);

export default ContentExample;
