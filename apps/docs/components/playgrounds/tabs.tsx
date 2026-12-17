"use client"

import { useState } from "react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@minthe/ui/tabs"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function TabsPlayground() {
  const [variant, setVariant] = useState<"default" | "line">("default")

  const code = [
    '<Tabs defaultValue="overview" className="w-full max-w-md">',
    `  <TabsList${variant === "line" ? ' variant="line"' : ""}>`,
    '    <TabsTrigger value="overview">Overview</TabsTrigger>',
    '    <TabsTrigger value="activity">Activity</TabsTrigger>',
    '    <TabsTrigger value="settings">Settings</TabsTrigger>',
    "  </TabsList>",
    '  <TabsContent value="overview">',
    "    Traffic, rankings, and assistant activity in one place.",
    "  </TabsContent>",
    "</Tabs>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Tabs defaultValue="overview" className="w-full max-w-md">
          <TabsList variant={variant}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent
            value="overview"
            className="text-body text-muted-foreground"
          >
            Traffic, rankings, and assistant activity in one place.
          </TabsContent>
          <TabsContent
            value="activity"
            className="text-body text-muted-foreground"
          >
            Recent edits, comments, and suggestions.
          </TabsContent>
          <TabsContent
            value="settings"
            className="text-body text-muted-foreground"
          >
            Project details, domains, and access.
          </TabsContent>
        </Tabs>
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "default", value: "default" },
            { label: "line", value: "line" },
          ],
          onChange: (value) => setVariant(value as "default" | "line"),
        },
      ]}
    />
  )
}
