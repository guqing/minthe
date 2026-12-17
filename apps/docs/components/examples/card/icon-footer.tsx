"use client"

import { ArrowRight, Lock, Sparkles } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@minthe/ui/card"

export function CardIconFooterDemo() {
  return (
    <div className="w-full max-w-sm">
      <Card>
        <CardHeader icon={<Lock />}>
          <CardTitle>Private pages</CardTitle>
          <CardDescription>
            Only invited teammates can open drafts.
          </CardDescription>
          <CardAction>
            <Sparkles className="size-4 text-icon" aria-hidden="true" />
          </CardAction>
        </CardHeader>
        <CardFooter>
          <Button variant="secondary" size="small">
            Manage access
            <ArrowRight />
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
