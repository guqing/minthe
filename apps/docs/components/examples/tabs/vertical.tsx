"use client"

import * as React from "react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@minthe/ui/tabs"

const sections = [
  {
    value: "general",
    label: "General",
    content: "Site name, logo, and default language.",
  },
  {
    value: "domains",
    label: "Domains",
    content: "Custom domains and redirects.",
  },
  {
    value: "search",
    label: "Search",
    content: "Indexing, synonyms, and result ranking.",
  },
]

export function TabsVerticalDemo() {
  const [active, setActive] = React.useState("general")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Tabs
        defaultValue="general"
        orientation="vertical"
        onValueChange={(value) => setActive(String(value))}
        className="w-full"
      >
        <TabsList variant="line">
          {sections.map((section) => (
            <TabsTrigger key={section.value} value={section.value}>
              {section.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {sections.map((section) => (
          <TabsContent key={section.value} value={section.value}>
            <p className="text-body text-muted-foreground">
              {section.content}
            </p>
          </TabsContent>
        ))}
      </Tabs>
      <p className="text-meta-sm text-muted-foreground">
        Active section: {active}
      </p>
    </div>
  )
}
