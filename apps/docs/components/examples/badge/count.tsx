"use client"

import { Bell } from "lucide-react"
import { Badge } from "@minthe/ui/badge"

export function BadgeCountDemo() {
  return (
    <div className="flex items-center gap-2 text-body text-foreground">
      <Bell className="size-4 text-icon" />
      <span>Notifications</span>
      <Badge size="small">3</Badge>
    </div>
  )
}
