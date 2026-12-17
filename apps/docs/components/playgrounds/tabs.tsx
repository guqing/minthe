"use client"

import { useState } from "react"
import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  type TabsVariant,
} from "@minthe/ui/tabs"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

function buildCode(variant: TabsVariant, disabled: boolean) {
  return `import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@minthe/ui/tabs";

<Tabs defaultValue="overview"${variant === "underline" ? "" : ` variant="${variant}"`}>
  <TabsList aria-label="Workspace sections">
    <TabsTab value="overview">Overview</TabsTab>
    <TabsTab value="projects">Projects</TabsTab>
    <TabsTab value="settings"${disabled ? " disabled" : ""}>Settings</TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="overview">Traffic and recent edits.</TabsPanel>
  <TabsPanel value="projects">Milestones and deadlines.</TabsPanel>
  <TabsPanel value="settings">Members and billing.</TabsPanel>
</Tabs>`
}

export function TabsPlayground() {
  const [variant, setVariant] = useState<TabsVariant>("underline")
  const [disabled, setDisabled] = useState(false)

  return (
    <PlaygroundPanel
      language="tsx"
      code={buildCode(variant, disabled)}
      preview={
        <Tabs
          key={`${variant}-${disabled}`}
          className="w-fit max-w-80"
          defaultValue="overview"
          variant={variant}
        >
          <TabsList aria-label="Workspace sections">
            <TabsTab value="overview">Overview</TabsTab>
            <TabsTab value="projects">Projects</TabsTab>
            <TabsTab value="settings" disabled={disabled}>Settings</TabsTab>
            <TabsIndicator />
          </TabsList>
          <TabsPanel value="overview">Traffic and recent edits.</TabsPanel>
          <TabsPanel value="projects">Milestones and deadlines.</TabsPanel>
          <TabsPanel value="settings">Members and billing.</TabsPanel>
        </Tabs>
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "underline", value: "underline" },
            { label: "segmented", value: "segmented" },
          ],
          onChange: (value) => setVariant(value as TabsVariant),
        },
        {
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
      ]}
    />
  )
}
