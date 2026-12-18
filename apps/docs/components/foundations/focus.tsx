"use client"

import { useState } from "react"
import { Settings } from "lucide-react"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  InlineCode,
  Prose,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const stateOptions = ["rest", "focus", "invalid"] as const

const stateClass: Record<(typeof stateOptions)[number], string> = {
  rest: "shadow-weak",
  focus: "shadow-weak-focus",
  invalid: "shadow-weak-destructive",
}

export function FocusFoundation() {
  const [state, setState] = useState<(typeof stateOptions)[number]>("focus")

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Focus playground preview"
        minHeight="min-h-55"
        controls={[
          {
            type: "select",
            label: "state",
            value: state,
            options: stateOptions.map((value) => ({ label: value, value })),
            onChange: (value) =>
              setState(value as (typeof stateOptions)[number]),
          },
        ]}
      >
        <span
          className={`flex h-8 items-center rounded-6 bg-surface-main-surface-2 px-2.5 text-14-bold text-text-main-strong ${stateClass[state]}`}
        >
          Deploy
        </span>
      </FoundationPlayground>

      <Heading as="h2" id="the-ring">The ring</Heading>
      <Prose>
        A 1px brand line sits inside a 2px halo. On a raised control it replaces
        the hairline, so the part keeps its lift.
      </Prose>
      <FoundationStage
        label="The focus ring on a button, a field, and a ghost button"
        minHeight="min-h-50"
      >
        <div className="flex flex-wrap items-center justify-center gap-10">
          <div className="flex flex-col items-center gap-3">
            <span className="flex h-8 items-center rounded-6 bg-surface-main-surface-2 px-2.5 text-14-bold text-text-main-strong shadow-weak-focus">
              Save
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              button
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <span className="flex h-8 w-42.5 items-center rounded-6 bg-surface-main-surface-2 px-2.5 text-14-regular text-text-main-strong shadow-weak-focus">
              acme-docs
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              field
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-6 shadow-focus-ring">
              <Settings aria-hidden="true" className="size-4 text-icon-main-base" />
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              ghost
            </span>
          </div>
        </div>
      </FoundationStage>
      <TextTable
        head={["Name", "Use"]}
        rows={[
          ["--shadow-part-focus-ring", <>The 1px line, in <InlineCode>stroke-brand-focus</InlineCode></>],
          ["--shadow-part-select-ring", <>The 2px halo, in <InlineCode>stroke-brand-base</InlineCode></>],
          ["shadow-focus-ring", "Flat parts such as links and ghost buttons"],
          ["shadow-weak-focus", "Raised controls such as buttons and fields"],
        ]}
      />

      <Heading as="h2" id="when-it-shows">When it shows</Heading>
      <Prose>
        Components show the ring for keyboard focus. Inputs and selects follow
        the same rule; add a plain <InlineCode>focus:</InlineCode> class only
        when a field should also show the ring after a click.
      </Prose>
      <TextTable
        head={["Variant", "Use"]}
        rows={[
          ["focus-visible:", "Buttons, tabs, switches, links, inputs, and selects"],
          ["focus:", "Add it yourself when a click shows the ring"],
          ["aria-invalid:", "Invalid fields keep a destructive ring, focused or not"],
        ]}
      />

      <Heading as="h2" id="outline">Outline</Heading>
      <Prose>
        Hide the outline without removing it.{" "}
        <InlineCode>outline-hidden</InlineCode> sets a transparent 2px outline,
        and high contrast mode paints it in a visible color.
      </Prose>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["outline-hidden", "Hides the outline but keeps it for high contrast mode"],
          ["outline-none", "Removes it for everyone, high contrast mode included"],
        ]}
      />
    </FoundationContent>
  )
}
