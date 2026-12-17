"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import { Input } from "@minthe/ui/input"
import { cn } from "@minthe/ui/cn"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"
import {
  FoundationSection,
  InlineCode,
  PreviewStage,
  Prose,
  ProseCodeBlock,
  ProseTable,
} from "@/components/foundations/foundation-primitives"

const webPointerCode = `@layer base {
  button:not(:disabled),
  [role="button"]:not([aria-disabled="true"]) {
    cursor: pointer;
  }
}`

export function CursorFoundation() {
  const [pointer, setPointer] = useState(false)

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Cursor preview" className="min-h-[180px]">
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="primary"
                size="base"
                className={cn(pointer ? "cursor-pointer" : "cursor-default")}
              >
                Deploy
              </Button>
              <a
                href="#preview"
                className="rounded-sm text-body-lg text-foreground underline decoration-1 underline-offset-[3px] decoration-border outline-none hover:decoration-foreground focus-visible:shadow-focus-ring"
              >
                Read the docs
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-meta-sm text-weak">
                --cursor
              </span>
              <SegmentedControl
                value={[pointer ? "pointer" : "default"]}
                onValueChange={(values) => {
                  if (values[0]) setPointer(values[0] === "pointer")
                }}
                aria-label="Interactive cursor"
              >
                <SegmentedControlItem value="default">default</SegmentedControlItem>
                <SegmentedControlItem value="pointer">pointer</SegmentedControlItem>
              </SegmentedControl>
            </div>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="which-cursor" title="Which cursor">
        <Prose>
          Controls keep the arrow, as in a native app. Only links show the hand.
        </Prose>
        <PreviewStage label="Cursor classes" className="min-h-[200px]">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <div className="flex flex-col items-center gap-2">
              <Button
                variant="secondary"
                size="base"
                className="cursor-default"
              >
                Save
              </Button>
              <span className="font-mono text-meta-sm text-weak">controls</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <a
                href="#which-cursor"
                className="rounded-sm text-body-lg text-foreground underline decoration-1 underline-offset-[3px] decoration-border outline-none hover:decoration-foreground focus-visible:shadow-focus-ring"
              >
                Read the docs
              </a>
              <span className="font-mono text-meta-sm text-weak">links</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="cursor-not-allowed">
                <Button variant="secondary" size="base" disabled>
                  Save
                </Button>
              </span>
              <span className="font-mono text-meta-sm text-weak">disabled</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Input
                aria-label="Cursor text field"
                placeholder="Search"
                className="w-40 cursor-text"
              />
              <span className="font-mono text-meta-sm text-weak">fields</span>
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["cursor-default / cursor-interactive", "Buttons, tabs, switches, checkboxes, and menu items"],
            ["cursor-pointer", "Links only, including a Button or menu item rendered as a link"],
            ["cursor-not-allowed", "Disabled and loading parts"],
            ["cursor-text", "Text fields and their addons"],
            ["cursor-scrub", "The drag area of a number input"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="web-pointers" title="Web pointers">
        <Prose>
          Prefer the hand on every control? Add one base rule in your own
          stylesheet. Disabled parts and links keep their cursors.
        </Prose>
        <ProseCodeBlock code={webPointerCode} language="css" title="globals.css" />
        <Prose>
          Minthe components accept <InlineCode>cursor-*</InlineCode> in{" "}
          <InlineCode>className</InlineCode>, so a wrapper or one control can opt
          into the hand without restyling anything else.
        </Prose>
      </FoundationSection>
    </>
  )
}
