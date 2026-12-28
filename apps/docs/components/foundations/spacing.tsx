"use client"

import { useState } from "react"
import { Button } from "@minthe-ui/ui/button"
import { Input } from "@minthe-ui/ui/input"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  InlineCode,
  Prose,
  ProseCodeBlock,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const gapOptions = ["1", "1.5", "2", "3", "4"] as const

const gapClass: Record<(typeof gapOptions)[number], string> = {
  "1": "gap-1",
  "1.5": "gap-1.5",
  "2": "gap-2",
  "3": "gap-3",
  "4": "gap-4",
}

const unitsCode = `<ul className="flex flex-col">
  <li className="flex items-center gap-2">`

export function SpacingFoundation() {
  const [gap, setGap] = useState<(typeof gapOptions)[number]>("2")

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Spacing playground preview"
        minHeight="min-h-50"
        controls={[
          {
            type: "select",
            label: "gap",
            value: gap,
            options: gapOptions.map((value) => ({ label: value, value })),
            onChange: (value) => setGap(value as (typeof gapOptions)[number]),
          },
        ]}
      >
        <div className={`flex ${gapClass[gap]}`}>
          <Button variant="secondary" size="base">Cancel</Button>
          <Button variant="primary" size="base">Save</Button>
        </div>
      </FoundationPlayground>

      <Heading as="h2" id="scale">Scale</Heading>
      <Prose>
        Minthe keeps Tailwind&apos;s spacing as it is. One step is 4px, and half
        steps work too.
      </Prose>
      <FoundationStage label="Spacing steps" minHeight="min-h-50">
        <ul className="flex flex-wrap items-end justify-center gap-6">
          {[
            { label: "0.5", width: "w-0.5" },
            { label: "1", width: "w-1" },
            { label: "1.5", width: "w-1.5" },
            { label: "2", width: "w-2" },
            { label: "2.5", width: "w-2.5" },
            { label: "3", width: "w-3" },
            { label: "4", width: "w-4" },
          ].map((step) => (
            <li key={step.label} className="flex flex-col items-center gap-3">
              <span className={`h-10 shrink-0 rounded-2 bg-brand-a5 ${step.width}`} />
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                {step.label}
              </span>
            </li>
          ))}
        </ul>
      </FoundationStage>
      <TextTable
        caption="The steps primitives use most"
        head={["Class", "Use"]}
        rows={[
          ["gap-1", "4px, between parts of one control"],
          ["gap-1.5", "6px, between an icon and its label"],
          ["gap-2", "8px, between the children of a list row"],
          ["p-4", "16px, inside cards and dialogs"],
        ]}
      />

      <Heading as="h2" id="sizes">Sizes</Heading>
      <Prose>
        Rows come in a few heights. Buttons, fields, and menu rows line up
        because they share them.
      </Prose>
      <FoundationStage label="Control heights" minHeight="min-h-50">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-3">
            <Button variant="secondary" size="small">Small</Button>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              28
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Button variant="secondary" size="base">Base</Button>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              32
            </span>
          </div>
          <div className="flex w-45 flex-col items-center gap-3">
            <Input
              aria-label="Search"
              placeholder="Search"
              className="h-8 rounded-6 border-0 bg-surface-main-surface-1 px-2 py-1.5 text-14-regular text-text-main-strong shadow-weak"
            />
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              32
            </span>
          </div>
        </div>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["h-7", "28px, small buttons and fields, control rows"],
          ["h-8", "32px, base buttons and fields, menu and list rows"],
          ["h-9", "36px, rows in an app shell"],
          ["size-4", "16px, the icon slot"],
          ["24px", "The smallest target, even for a 15px checkbox"],
        ]}
      />

      <Heading as="h2" id="units">Units</Heading>
      <Prose>
        Spacing and text are in rem, so the whole interface follows the browser
        font size. Pixels stay only for lines that should not grow: borders,{" "}
        <InlineCode>var(--hairline)</InlineCode>, focus rings, shadows, and the
        radius math.
      </Prose>
      <ProseCodeBlock code={unitsCode} language="tsx" title="list.tsx" />
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["gap-2", "One gap on the parent spaces the children of a row"],
          ["mt-* ms-*", "Never margins on the children of a list row"],
        ]}
      />
    </FoundationContent>
  )
}
