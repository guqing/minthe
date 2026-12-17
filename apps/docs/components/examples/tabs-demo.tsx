"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@minthe/ui/tabs"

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

export function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList>
        {panels.map((panel) => (
          <TabsTrigger key={panel.value} value={panel.value}>
            {panel.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {panels.map((panel) => (
        <TabsContent
          key={panel.value}
          value={panel.value}
          className="text-body text-muted-foreground"
        >
          {panel.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}

export function TabsLineDemo() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList variant="line">
        {panels.map((panel) => (
          <TabsTrigger key={panel.value} value={panel.value}>
            {panel.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {panels.map((panel) => (
        <TabsContent
          key={panel.value}
          value={panel.value}
          className="text-body text-muted-foreground"
        >
          {panel.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}
