"use client"

import { useState } from "react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@minthe/ui/tabs"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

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

export function TabsPlayground() {
  const [variant, setVariant] = useState<"default" | "line">("default")

  const code = [
    '<Tabs defaultValue="overview" className="w-full max-w-md">',
    `  <TabsList${variant === "line" ? ' variant="line"' : ""}>`,
    ...panels.map(
      (panel) =>
        `    <TabsTrigger value="${panel.value}">${panel.label}</TabsTrigger>`
    ),
    "  </TabsList>",
    ...panels.flatMap((panel) => [
      `  <TabsContent value="${panel.value}" className="text-body text-muted-foreground">`,
      `    ${panel.content}`,
      "  </TabsContent>",
    ]),
    "</Tabs>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Tabs defaultValue="overview" className="w-full max-w-md">
          <TabsList variant={variant}>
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
