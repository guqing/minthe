"use client"

import { ArrowRight } from "lucide-react"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@minthe/ui/card"

export function CardNavigationCardDemo() {
  return (
    <div className="w-full max-w-sm">
      <Card>
        <CardHeader>
          <CardTitle href="#card-components" stretched>
            Components
          </CardTitle>
          <CardDescription>
            Browse every Minthe component and its API.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <span className="text-meta-sm text-muted-foreground">
            Updated today
          </span>
          <ArrowRight className="ml-auto size-4 text-icon" aria-hidden="true" />
        </CardFooter>
      </Card>
    </div>
  )
}
