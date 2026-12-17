"use client"

import { Mail } from "lucide-react"
import { ScrollArea } from "@minthe/ui/scroll-area"

export function ScrollAreaBasicDemo() {
  return (
    <div className="w-64 overflow-hidden rounded-md border border-border">
      <ScrollArea className="h-40 w-full">
        <div className="flex flex-col gap-2 p-3">
          {Array.from({ length: 20 }, (_, index) => (
            <div key={index} className="flex items-center gap-2 text-body">
              <Mail className="size-4 text-icon" />
              Item {index + 1}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
