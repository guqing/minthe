"use client"

import { useState } from "react"
import { List, ListItem, type ListMarker } from "@minthe/ui/list"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const markerLine = (marker: ListMarker) =>
  marker === "dot" ? "" : ` marker="${marker}"`

export function ListPlayground() {
  const [marker, setMarker] = useState<ListMarker>("dot")

  const code = `import { List, ListItem } from "@minthe/ui/list";

<List${markerLine(marker)}>
  <ListItem>Install the CLI</ListItem>
  <ListItem>Create a project</ListItem>
  <ListItem>Push to deploy</ListItem>
</List>`

  return (
    <PlaygroundPanel
      ariaLabel="List playground preview"
      language="tsx"
      code={code}
      preview={
        <List key={marker} marker={marker}>
          <ListItem>Install the CLI</ListItem>
          <ListItem>Create a project</ListItem>
          <ListItem>Push to deploy</ListItem>
        </List>
      }
      controls={[
        {
          type: "select",
          label: "marker",
          value: marker,
          options: [
            { label: "dot", value: "dot" },
            { label: "number", value: "number" },
            { label: "box", value: "box" },
          ],
          onChange: (value) => setMarker(value as ListMarker),
        },
      ]}
    />
  )
}
