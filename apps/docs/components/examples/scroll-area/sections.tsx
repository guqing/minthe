"use client"

import { ScrollArea } from "@minthe/ui/scroll-area"

const sections = [
  {
    title: "Guides",
    items: ["Getting started", "Components", "For agents"],
  },
  {
    title: "Foundations",
    items: ["Color", "Typography", "Radius", "Shadows"],
  },
  {
    title: "Operations",
    items: ["Registry", "Changelog", "Deployments"],
  },
]

export function ScrollAreaSectionsDemo() {
  return (
    <div className="w-64 overflow-hidden rounded-md border border-border">
      <ScrollArea className="h-48 w-full">
        <div className="flex flex-col gap-3 p-3">
          {sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-1.5">
              <span className="text-meta-sm text-muted-foreground">
                {section.title}
              </span>
              {section.items.map((item) => (
                <span key={item} className="text-body text-foreground">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
