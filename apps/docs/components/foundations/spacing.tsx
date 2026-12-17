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
  ProseCodeBlock,
  ProseTable,
} from "@/components/foundations/foundation-primitives"

const gapOptions = [
  { value: "0.5", label: "0.5", className: "gap-0.5" },
  { value: "1", label: "1", className: "gap-1" },
  { value: "1.5", label: "1.5", className: "gap-1.5" },
  { value: "2", label: "2", className: "gap-2" },
  { value: "2.5", label: "2.5", className: "gap-2.5" },
  { value: "3", label: "3", className: "gap-3" },
  { value: "4", label: "4", className: "gap-4" },
] as const

const stepBars = [
  { step: "0.5", px: 2 },
  { step: "1", px: 4 },
  { step: "1.5", px: 6 },
  { step: "2", px: 8 },
  { step: "2.5", px: 10 },
  { step: "3", px: 12 },
  { step: "4", px: 16 },
]

const unitsCode = `<ul className="flex flex-col">
  <li className="flex items-center gap-2">
    <span>Label</span>
    <span>Value</span>
  </li>
</ul>`

export function SpacingFoundation() {
  const [gap, setGap] = useState("2")
  const active = gapOptions.find((option) => option.value === gap) ?? gapOptions[3]

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Spacing preview" className="min-h-[180px]">
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <div className={`flex items-center ${active.className}`}>
              <Button variant="secondary" size="base">
                Cancel
              </Button>
              <Button variant="primary" size="base">
                Save
              </Button>
            </div>
            <SegmentedControl
              value={[gap]}
              onValueChange={(values) => {
                if (values[0]) setGap(values[0])
              }}
              aria-label="Gap step"
            >
              {gapOptions.map((option) => (
                <SegmentedControlItem key={option.value} value={option.value}>
                  {option.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <span className="text-meta-sm text-weak">gap-{gap}</span>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="scale" title="Scale">
        <Prose>
          Minthe keeps Tailwind&apos;s spacing as it is. One step is 4px, and
          half steps work too.
        </Prose>
        <PreviewStage label="Spacing steps" className="min-h-[160px]">
          <div className="flex w-full max-w-xl flex-wrap items-end justify-center gap-5">
            {stepBars.map((bar) => (
              <div key={bar.step} className="flex w-10 flex-col items-center gap-2">
                <div
                  className="rounded-sm bg-brand"
                  style={{ width: `${bar.px}px`, height: "4rem" }}
                />
                <span className="font-mono text-meta-sm text-weak">
                  {bar.step}
                </span>
              </div>
            ))}
          </div>
        </PreviewStage>
        <Prose>The steps primitives use most</Prose>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["gap-1", "4px, between parts of one control"],
            ["gap-1.5", "6px, between an icon and its label"],
            ["gap-2", "8px, between the children of a list row"],
            ["p-4", "16px, inside cards and dialogs"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="sizes" title="Sizes">
        <Prose>
          Rows come in a few heights. Buttons, fields, and menu rows line up
          because they share them.
        </Prose>
        <PreviewStage label="Control sizes" className="min-h-[180px]">
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="secondary" size="small">
                Small 28
              </Button>
              <Button variant="secondary" size="base">
                Base 32
              </Button>
              <Input
                aria-label="Base field example"
                placeholder="Field 32"
                className="w-40"
              />
            </div>
            <div className="flex items-center gap-2 text-meta-sm text-weak">
              <span className="size-4 rounded-sm border border-border bg-surface-raised" />
              size-4 icon slot
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["h-7", "28px, small buttons and fields, control rows"],
            ["h-8", "32px, base buttons and fields, menu and list rows"],
            ["h-9", "36px, rows in an app shell"],
            ["size-4", "16px, the icon slot"],
            ["size-6", "24px, the smallest target, even for a small checkbox"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="units" title="Units">
        <Prose>
          Spacing and text are in rem, so the whole interface follows the
          browser font size. Pixels stay only for lines that should not grow:
          borders, <InlineCode>--hairline</InlineCode>, focus rings, shadows,
          and radius math.
        </Prose>
        <ProseCodeBlock code={unitsCode} language="tsx" />
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["gap-2", "One gap on the parent spaces the children of a row"],
            ["mt-* / ms-*", "Never margins on the children of a list row"],
          ]}
        />
      </FoundationSection>
    </>
  )
}
