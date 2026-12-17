"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardGroup,
  CardIcon,
  CardLink,
  CardTitle,
} from "@minthe/ui/card"

type IconProps = { children: React.ReactNode; className?: string }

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
)

const Code = () => (
  <Icon>
    <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />
  </Icon>
)

const File = () => (
  <Icon>
    <path d="M3.17 13.5V2.5C3.17 2.13 3.47 1.83 3.83 1.83H12.17C12.53 1.83 12.83 2.13 12.83 2.5V10.4V10.64C12.83 11.15 12.67 11.65 12.36 12.05C11.36 13.38 9.79 14.17 8.12 14.17H4H3.83C3.47 14.17 3.17 13.87 3.17 13.5Z" />
    <path d="M12.83 10.4C12.83 12.11 10.43 12.11 9.4 11.43L8.66 12.16C7.37 13.44 5.82 14.17 4 14.17" />
  </Icon>
)

const Globe = () => (
  <Icon>
    <path d="M14.33 8C14.33 11.5 11.5 14.33 8 14.33C4.5 14.33 1.67 11.5 1.67 8C1.67 4.5 4.5 1.67 8 1.67C11.5 1.67 14.33 4.5 14.33 8Z" />
    <path d="M8 14.33C6.53 14.33 5.33 11.5 5.33 8C5.33 4.5 6.53 1.67 8 1.67C9.47 1.67 10.67 4.5 10.67 8C10.67 11.5 9.47 14.33 8 14.33Z" />
    <path d="M14 8H2" />
  </Icon>
)

const Play = () => (
  <Icon>
    <path d="M4.5 3.25v9.5L12 8Z" />
  </Icon>
)

const CARDS = [
  {
    description: "Go live in minutes.",
    href: "#quickstart",
    icon: <Play />,
    title: "Quickstart",
  },
  {
    description: "Every endpoint, with examples.",
    href: "#api-reference",
    icon: <Code />,
    title: "API reference",
  },
  {
    description: "Pages in MDX.",
    href: "#writing-content",
    icon: <File />,
    title: "Writing content",
  },
  {
    description: "Use your own domain.",
    href: "#custom-domain",
    icon: <Globe />,
    title: "Custom domain",
  },
]

export function CardGroupDemo() {
  return (
    <CardGroup className="w-full max-w-160" columns={2}>
      {CARDS.map((card) => (
        <Card key={card.title} variant="background">
          <CardIcon>{card.icon}</CardIcon>
          <CardContent>
            <CardTitle>
              <h3>
                <CardLink href={card.href}>{card.title}</CardLink>
              </h3>
            </CardTitle>
            <CardDescription>{card.description}</CardDescription>
          </CardContent>
        </Card>
      ))}
    </CardGroup>
  )
}
