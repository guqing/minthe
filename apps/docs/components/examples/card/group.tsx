"use client"

import { Code, FileText, Globe, Play } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardGroup,
  CardIcon,
  CardLink,
  CardTitle,
} from "@minthe/ui/card"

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
    icon: <FileText />,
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
