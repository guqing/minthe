"use client"

import * as React from "react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@minthe/ui/tabs"
import { Button } from "@minthe/ui/button"

const steps = ["overview", "activity", "settings"]
const labels: Record<string, string> = {
  overview: "Overview",
  activity: "Activity",
  settings: "Settings",
}

export function TabsControlledDemo() {
  const [value, setValue] = React.useState("overview")

  const step = (offset: number) => {
    const index = steps.indexOf(value)
    const next = steps[(index + offset + steps.length) % steps.length]
    setValue(next)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="small" onClick={() => step(-1)}>
          Previous
        </Button>
        <Button variant="secondary" size="small" onClick={() => step(1)}>
          Next view
        </Button>
        <span className="text-meta-sm text-muted-foreground">
          Selected: {labels[value]}
        </span>
      </div>
      <Tabs
        value={value}
        onValueChange={(next) => setValue(String(next))}
        className="w-full"
      >
        <TabsList>
          {steps.map((item) => (
            <TabsTrigger key={item} value={item}>
              {labels[item]}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="overview">
          <p className="text-body text-muted-foreground">
            Traffic, rankings, and assistant activity in one place.
          </p>
        </TabsContent>
        <TabsContent value="activity">
          <p className="text-body text-muted-foreground">
            Recent edits, comments, and suggestions.
          </p>
        </TabsContent>
        <TabsContent value="settings">
          <p className="text-body text-muted-foreground">
            Project details, domains, and access.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  )
}
