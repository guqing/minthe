"use client"

import { Code, FileText, Globe, Play } from "lucide-react"
import {
  Card,
  CardContent,
  CardGroup,
  CardIcon,
  CardLink,
  CardTitle,
} from "@minthe/ui/card"

const CARDS = [
  { href: "#quickstart", icon: <Play />, title: "Quickstart" },
  { href: "#api-reference", icon: <Code />, title: "API reference" },
  { href: "#writing-content", icon: <FileText />, title: "Writing content" },
  { href: "#custom-domain", icon: <Globe />, title: "Custom domain" },
]

export function CardJoinedDemo() {
  return (
    <CardGroup className="w-full max-w-160" columns={2} joined>
      {CARDS.map((card) => (
        <Card key={card.title} variant="background">
          <CardIcon>{card.icon}</CardIcon>
          <CardContent>
            <CardTitle>
              <h3>
                <CardLink href={card.href}>{card.title}</CardLink>
              </h3>
            </CardTitle>
          </CardContent>
        </Card>
      ))}
    </CardGroup>
  )
}
