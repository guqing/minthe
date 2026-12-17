"use client"

import * as React from "react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@minthe/ui/tabs"

const panels = [
  {
    value: "overview",
    label: "Overview",
    content: "Traffic, rankings, and assistant activity in one place.",
  },
  {
    value: "activity",
    label: "Activity",
    content: "Recent edits, comments, and suggestions.",
  },
  {
    value: "settings",
    label: "Settings",
    content: "Project details, domains, and access.",
  },
]

export function TabsLineDemo() {
  const [active, setActive] = React.useState("overview")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Tabs
        defaultValue="overview"
        onValueChange={(value) => setActive(String(value))}
        className="w-full"
      >
        <TabsList variant="line">
          {panels.map((panel) => (
            <TabsTrigger key={panel.value} value={panel.value}>
              {panel.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {panels.map((panel) => (
          <TabsContent key={panel.value} value={panel.value}>
            <p className="text-body text-muted-foreground">{panel.content}</p>
          </TabsContent>
        ))}
      </Tabs>
      <p className="text-meta-sm text-muted-foreground">
        Active tab: {active}
      </p>
    </div>
  )
}
