"use client"

import { useState } from "react"
import { Play } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardIcon,
  CardLink,
  CardTitle,
  type CardOrientation,
  type CardVariant,
} from "@minthe/ui/card"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function CardPlayground() {
  const [variant, setVariant] = useState<CardVariant>("background")
  const [orientation, setOrientation] = useState<CardOrientation>("vertical")

  const code = `import {
  Card,
  CardContent,
  CardDescription,
  CardIcon,
  CardLink,
  CardTitle,
} from "@minthe/ui/card";
import { Play } from "lucide-react";

<Card variant="${variant}"${orientation === "horizontal" ? ' orientation="horizontal"' : ""}>
  <CardIcon>
    <Play />
  </CardIcon>
  <CardContent>
    <CardTitle>
      <h3>
        <CardLink href="#quickstart">Quickstart</CardLink>
      </h3>
    </CardTitle>
    <CardDescription>Get your docs site live in minutes.</CardDescription>
  </CardContent>
</Card>`

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Card variant={variant} orientation={orientation} className="w-full max-w-80">
          <CardIcon>
            <Play />
          </CardIcon>
          <CardContent>
            <CardTitle>
              <h3>
                <CardLink href="#quickstart">Quickstart</CardLink>
              </h3>
            </CardTitle>
            <CardDescription>Get your docs site live in minutes.</CardDescription>
          </CardContent>
        </Card>
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: [
            { label: "plain", value: "plain" },
            { label: "background", value: "background" },
            { label: "separator", value: "separator" },
          ],
          onChange: (value) => setVariant(value as CardVariant),
        },
        {
          type: "segmented",
          label: "orientation",
          value: orientation,
          options: [
            { label: "vertical", value: "vertical" },
            { label: "horizontal", value: "horizontal" },
          ],
          onChange: (value) => setOrientation(value as CardOrientation),
        },
      ]}
    />
  )
}
