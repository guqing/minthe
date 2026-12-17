"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"
import {
  FoundationSection,
  PreviewStage,
  Prose,
  ProseCodeBlock,
  ProseTable,
} from "@/components/foundations/foundation-primitives"

const variantOptions = ["secondary", "primary", "brand", "ghost"] as const
type HoverVariant = (typeof variantOptions)[number]

const guardCode = "not-data-disabled:not-aria-busy:hover:bg-accent"

export function HoverFoundation() {
  const [variant, setVariant] = useState<string>("secondary")
  const activeVariant = (
    variantOptions.includes(variant as HoverVariant) ? variant : "secondary"
  ) as HoverVariant

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Hover preview" className="min-h-[180px]">
          <div className="flex w-full max-w-md flex-col items-center gap-5">
            <Button variant={activeVariant} size="base">
              Deploy
            </Button>
            <div className="flex items-center gap-3">
              <span className="font-mono text-meta-sm text-weak">variant</span>
              <SegmentedControl
                value={[activeVariant]}
                onValueChange={(values) => {
                  if (values[0]) setVariant(values[0])
                }}
                aria-label="Button variant"
              >
                {variantOptions.map((option) => (
                  <SegmentedControlItem key={option} value={option}>
                    {option}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
            <span className="text-meta-sm text-weak">
              Hover or focus the button to see its state.
            </span>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="two-kinds" title="Two kinds">
        <Prose>
          A filled part mixes a little ink into its own color. A transparent
          part gets a flat overlay.
        </Prose>
        <PreviewStage label="Hover variants" className="min-h-[200px]">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {(
              [
                { label: "primary", variant: "primary" },
                { label: "brand", variant: "brand" },
                { label: "secondary", variant: "secondary" },
                { label: "tertiary", variant: "tertiary" },
                { label: "ghost", variant: "ghost" },
              ] as const
            ).map((item) => (
              <div key={item.variant} className="flex flex-col items-center gap-2">
                <Button variant={item.variant} size="base">
                  Save
                </Button>
                <span className="font-mono text-meta-sm text-weak">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </PreviewStage>
        <Prose>Mix into the fill</Prose>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["hover:bg-card-hover", "Cards and fields, 2%"],
            ["hover:bg-secondary-hover", "Secondary buttons, 5%"],
            ["hover:bg-primary-hover", "Primary fill, 8%"],
            ["hover:bg-brand/90", "Brand fill, 10%"],
          ]}
        />
        <Prose>Flat overlay</Prose>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["hover:bg-accent", "Ghost buttons and list rows, 2% in light and 8% in dark"],
            ["hover:text-foreground", "Raises muted text on hover"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="guard-every-hover" title="Guard every hover">
        <Prose>
          A hover must not fire on a disabled part. Put the guard in front of
          every hover class.
        </Prose>
        <ProseCodeBlock code={guardCode} language="tsx" />
        <ProseTable
          head={["Variant", "Use"]}
          rows={[
            ["not-data-disabled:", "Required on every hover"],
            ["not-aria-busy:", "Also for parts that load"],
            ["not-data-active:", "Also for parts that can be selected"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="timing" title="Timing">
        <Prose>
          Hover starts at once. Only tooltips have an open delay.
        </Prose>
        <ProseTable
          head={["Time", "Use"]}
          rows={[
            ["0ms", "Button fills change instantly"],
            ["150ms", "Other color changes, and the tooltip delay"],
            ["400ms", "After one tooltip closes, the next opens with no delay within this window"],
          ]}
        />
      </FoundationSection>
    </>
  )
}
