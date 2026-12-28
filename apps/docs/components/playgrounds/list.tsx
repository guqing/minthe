"use client"

import { useState } from "react"
import { List, ListItem, type ListMarkerKind as ListMarker } from "@minthe-ui/ui/list"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const markerLine = (marker: ListMarker, reversed: boolean) =>
  `${marker === "dot" ? "" : ` marker="${marker}"`}${reversed ? " reversed" : ""}`

export function ListPlayground() {
  const [marker, setMarker] = useState<ListMarker>("dot")
  const [reversed, setReversed] = useState(false)
  const ordered = marker !== "dot"

  const code = `import { List } from "@minthe-ui/ui/list";

<List.Root${markerLine(marker, ordered && reversed)}>
  <List.Item>Install the CLI</List.Item>
  <List.Item>Create a project</List.Item>
  <List.Item>Push to deploy</List.Item>
</List.Root>`

  return (
    <PlaygroundPanel
      ariaLabel="List playground preview"
      language="tsx"
      code={code}
      preview={
        <List key={marker} marker={marker} reversed={ordered && reversed}>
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
        ...(ordered
          ? [
              {
                type: "switch" as const,
                label: "reversed",
                checked: reversed,
                onChange: setReversed,
              },
            ]
          : []),
      ]}
    />
  )
}
