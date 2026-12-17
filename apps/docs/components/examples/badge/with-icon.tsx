"use client"

import { Check, CircleAlert, Info } from "lucide-react"
import { Badge } from "@minthe/ui/badge"

export function BadgeWithIconDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success">
        <Check />
        Published
      </Badge>
      <Badge variant="warning">
        <CircleAlert />
        Needs review
      </Badge>
      <Badge variant="info">
        <Info />
        Draft
      </Badge>
    </div>
  )
}
