"use client"

import { useState } from "react"
import {
  Steps,
  StepsContent,
  StepsDescription,
  StepsItem,
  StepsMarker,
  StepsTitle,
  type StepsMarkerVariant,
  type StepsVariant,
} from "@minthe/ui/steps"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const ITEMS = [
  {
    title: "Install the CLI",
    description: "Run npm i -g mint.",
  },
  {
    title: "Create a project",
    description: "Start from the template.",
  },
  {
    title: "Deploy",
    description: "Push to main to go live.",
  },
]

const markerOptions: StepsMarkerVariant[] = ["box", "circle", "number", "dot"]

export function StepsPlayground() {
  const [variant, setVariant] = useState<StepsVariant>("timeline")
  const [marker, setMarker] = useState<StepsMarkerVariant>("box")
  const [dashed, setDashed] = useState(false)

  const attrs = [
    variant === "timeline" ? "" : ` variant="${variant}"`,
    variant === "timeline" && marker !== "box" ? ` marker="${marker}"` : "",
    variant === "timeline" && dashed ? ' line="dashed"' : "",
  ].join("")

  const code = `import { Steps, StepsContent, StepsDescription, StepsItem, StepsMarker, StepsTitle } from "@minthe/ui/steps";

<Steps${attrs}>
  <StepsItem>
    <StepsMarker />
    <StepsContent>
      <StepsTitle>Install the CLI</StepsTitle>
      <StepsDescription>Run npm i -g mint.</StepsDescription>
    </StepsContent>
  </StepsItem>
  <StepsItem>
    <StepsMarker />
    <StepsContent>
      <StepsTitle>Create a project</StepsTitle>
      <StepsDescription>Start from the template.</StepsDescription>
    </StepsContent>
  </StepsItem>
  <StepsItem>
    <StepsMarker />
    <StepsContent>
      <StepsTitle>Deploy</StepsTitle>
      <StepsDescription>Push to main to go live.</StepsDescription>
    </StepsContent>
  </StepsItem>
</Steps>`

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Steps
          key={`${variant}-${marker}-${dashed}`}
          className="w-fit max-w-80"
          marker={variant === "timeline" ? marker : "box"}
          line={variant === "timeline" && dashed ? "dashed" : "solid"}
          variant={variant}
        >
          {ITEMS.map((item) => (
            <StepsItem key={item.title}>
              <StepsMarker />
              <StepsContent>
                <StepsTitle>{item.title}</StepsTitle>
                <StepsDescription>{item.description}</StepsDescription>
              </StepsContent>
            </StepsItem>
          ))}
        </Steps>
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "timeline", value: "timeline" },
            { label: "divided", value: "divided" },
          ],
          onChange: (value) => setVariant(value as StepsVariant),
        },
        {
          type: "select",
          label: "marker",
          value: marker,
          options: markerOptions.map((item) => ({
            label: item,
            value: item,
          })),
          onChange: (value) => setMarker(value as StepsMarkerVariant),
        },
        {
          type: "switch",
          label: "dashed",
          checked: dashed,
          onChange: setDashed,
        },
      ]}
    />
  )
}
