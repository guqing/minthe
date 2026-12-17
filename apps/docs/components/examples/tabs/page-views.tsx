"use client"

import * as React from "react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@minthe/ui/tabs"

const views = [
  {
    value: "preview",
    label: "Preview",
    title: "Rendered page",
    body: "Readers see the published layout, navigation, and search index.",
  },
  {
    value: "source",
    label: "Source",
    title: "MDX source",
    body: "Edit headings, components, and frontmatter without leaving the page.",
  },
  {
    value: "history",
    label: "History",
    title: "Version history",
    body: "Compare drafts and restore an earlier revision when needed.",
  },
]

export function TabsPageViewsDemo() {
  const [active, setActive] = React.useState("preview")

  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      <Tabs
        defaultValue="preview"
        onValueChange={(value) => setActive(String(value))}
        className="w-full"
      >
        <TabsList variant="line">
          {views.map((view) => (
            <TabsTrigger key={view.value} value={view.value}>
              {view.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {views.map((view) => (
          <TabsContent key={view.value} value={view.value}>
            <div className="flex flex-col gap-1 rounded-lg border border-border bg-card p-4">
              <p className="text-label text-foreground">{view.title}</p>
              <p className="text-body text-muted-foreground">{view.body}</p>
            </div>
          </TabsContent>
        ))}
      </Tabs>
      <p className="text-meta-sm text-muted-foreground">Viewing: {active}</p>
    </div>
  )
}
