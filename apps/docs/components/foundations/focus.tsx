"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import { Input } from "@minthe/ui/input"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"
import {
  FoundationSection,
  InlineCode,
  PreviewStage,
  Prose,
  ProseTable,
} from "@/components/foundations/foundation-primitives"

export function FocusFoundation() {
  const [showRing, setShowRing] = useState(true)

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Focus preview" className="min-h-[200px]">
          <div className="flex w-full max-w-md flex-col items-center gap-5">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="primary" size="base">
                Deploy
              </Button>
              <Input
                aria-label="Focus preview field"
                defaultValue="acme-docs"
                className="w-44"
              />
            </div>
            <SegmentedControl
              value={[showRing ? "focus" : "rest"]}
              onValueChange={(values) => {
                if (values[0]) setShowRing(values[0] === "focus")
              }}
              aria-label="Focus state"
            >
              <SegmentedControlItem value="rest">rest</SegmentedControlItem>
              <SegmentedControlItem value="focus">focus</SegmentedControlItem>
            </SegmentedControl>
            <span className="text-meta-sm text-weak">
              Tab to the button or field to see the live ring.
            </span>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="the-ring" title="The ring">
        <Prose>
          A 1px brand line sits inside a 2px halo. On a raised control it
          replaces the hairline, so the part keeps its lift.
        </Prose>
        <PreviewStage label="Focus ring examples" className="min-h-[200px]">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div
              className={
                "flex h-8 items-center rounded-md border border-transparent bg-primary px-2.5 text-label text-primary-foreground " +
                (showRing ? "shadow-weak-focus" : "shadow-weak")
              }
            >
              Save
            </div>
            <div
              className={
                "flex h-8 items-center rounded-md bg-transparent px-2.5 text-label text-foreground " +
                (showRing ? "shadow-focus-ring" : "")
              }
            >
              Ghost action
            </div>
            <div
              className={
                "flex h-8 w-44 items-center rounded-md border border-input bg-surface-raised px-2.5 text-body text-foreground " +
                (showRing ? "shadow-weak-focus" : "shadow-weak")
              }
            >
              acme-docs
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Name", "Use"]}
          rows={[
            ["--shadow-part-focus-ring", "The 1px line, in the ring color"],
            ["--shadow-part-focus-halo", "The 2px halo around the line"],
            ["shadow-focus-ring", "Flat parts such as links and ghost buttons"],
            ["shadow-weak-focus", "Raised controls such as buttons and fields"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="when-it-shows" title="When it shows">
        <Prose>
          Buttons, tabs, switches, and links show the ring only for keyboard
          focus. Text fields show it on any focus, because typing goes there.
        </Prose>
        <ProseTable
          head={["Variant", "Use"]}
          rows={[
            ["focus-visible:", "Buttons, tabs, switches, and links"],
            ["focus:", "Text fields"],
            ["aria-invalid:", "Invalid fields keep a destructive ring, focused or not"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="outline" title="Outline">
        <Prose>
          Hide the outline without removing it.{" "}
          <InlineCode>outline-hidden</InlineCode> sets a transparent 2px
          outline, and high contrast mode paints it in a visible color.
        </Prose>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["outline-hidden", "Hides the outline but keeps it for high contrast mode"],
            ["outline-none", "Removes it for everyone, high contrast mode included"],
          ]}
        />
      </FoundationSection>
    </>
  )
}
