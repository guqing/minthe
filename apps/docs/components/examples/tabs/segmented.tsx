"use client"

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@minthe/ui/tabs"

export function TabsSegmentedDemo() {
  return (
    <Tabs className="w-fit max-w-80" defaultValue="npm" variant="segmented">
      <TabsList aria-label="Package manager">
        <TabsTab value="npm">npm</TabsTab>
        <TabsTab value="pnpm">pnpm</TabsTab>
        <TabsTab value="yarn">yarn</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="npm">
        <code className="text-13-mono">npm i -g mint</code>
      </TabsPanel>
      <TabsPanel value="pnpm">
        <code className="text-13-mono">pnpm add -g mint</code>
      </TabsPanel>
      <TabsPanel value="yarn">
        <code className="text-13-mono">yarn global add mint</code>
      </TabsPanel>
    </Tabs>
  )
}
