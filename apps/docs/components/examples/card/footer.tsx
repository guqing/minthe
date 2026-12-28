"use client"

import { Card } from "@minthe-ui/ui/card";
import { Link } from "@minthe-ui/ui/link";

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

const Globe = () => (
  <Icon>
    <path d="M14.33 8C14.33 11.5 11.5 14.33 8 14.33C4.5 14.33 1.67 11.5 1.67 8C1.67 4.5 4.5 1.67 8 1.67C11.5 1.67 14.33 4.5 14.33 8Z" />
    <path d="M8 14.33C6.53 14.33 5.33 11.5 5.33 8C5.33 4.5 6.53 1.67 8 1.67C9.47 1.67 10.67 4.5 10.67 8C10.67 11.5 9.47 14.33 8 14.33Z" />
    <path d="M14 8H2" />
  </Icon>
);

const FooterExample = () => (
  <Card.Root className="w-full max-w-88" variant="separator">
    <Card.Icon>
      <Globe />
    </Card.Icon>
    <Card.Content>
      <Card.Title>
        <h3>Custom domain</h3>
      </Card.Title>
      <Card.Description>Point your own domain at your docs.</Card.Description>
      <Card.Footer>
        <Link href="#custom-domain">Set up a domain</Link>
      </Card.Footer>
    </Card.Content>
  </Card.Root>
);

export default FooterExample;
