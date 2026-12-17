"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardIcon,
  CardTitle,
} from "@minthe/ui/card"
import { Link } from "@minthe/ui/link"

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

const Globe = () => (
  <Icon>
    <path d="M14.33 8C14.33 11.5 11.5 14.33 8 14.33C4.5 14.33 1.67 11.5 1.67 8C1.67 4.5 4.5 1.67 8 1.67C11.5 1.67 14.33 4.5 14.33 8Z" />
    <path d="M8 14.33C6.53 14.33 5.33 11.5 5.33 8C5.33 4.5 6.53 1.67 8 1.67C9.47 1.67 10.67 4.5 10.67 8C10.67 11.5 9.47 14.33 8 14.33Z" />
    <path d="M14 8H2" />
  </Icon>
)

export function CardFooterDemo() {
  return (
    <Card className="w-full max-w-88" variant="separator">
      <CardIcon>
        <Globe />
      </CardIcon>
      <CardContent>
        <CardTitle>
          <h3>Custom domain</h3>
        </CardTitle>
        <CardDescription>Point your own domain at your docs.</CardDescription>
        <CardFooter>
          <Link href="#custom-domain">Set up a domain</Link>
        </CardFooter>
      </CardContent>
    </Card>
  )
}
