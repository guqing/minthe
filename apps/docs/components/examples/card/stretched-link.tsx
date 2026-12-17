"use client"

import { ArrowRight } from "lucide-react"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@minthe/ui/card"

export function CardStretchedLinkDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle href="#card-stretched" stretched>
            Getting started
          </CardTitle>
          <CardDescription>
            The whole card is clickable through the title link.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <span className="text-meta-sm text-muted-foreground">
            Updated 2 days ago
          </span>
          <ArrowRight className="ml-auto size-4 text-icon" aria-hidden="true" />
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle href="#card-inline">Components</CardTitle>
          <CardDescription>
            A normal inline title link without stretched click area.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
