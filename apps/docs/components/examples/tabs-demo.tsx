"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@minthe/ui/tabs"

export function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-body text-muted-foreground">
        Traffic, rankings, and assistant activity in one place.
      </TabsContent>
      <TabsContent value="activity" className="text-body text-muted-foreground">
        Recent edits, comments, and suggestions.
      </TabsContent>
      <TabsContent value="settings" className="text-body text-muted-foreground">
        Project details, domains, and access.
      </TabsContent>
    </Tabs>
  )
}
