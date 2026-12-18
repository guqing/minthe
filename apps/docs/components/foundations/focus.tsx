"use client"

import { useState } from "react"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  InlineCode,
  Prose,
  Swatch,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const stateOptions = ["rest", "focus", "invalid"] as const

const stateClass: Record<(typeof stateOptions)[number], string> = {
  rest: "shadow-weak",
  focus: "shadow-weak-focus",
  invalid: "shadow-weak-destructive",
}

/** The settings glyph used by the ghost-button focus sample. */
function SettingsGlyph() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 text-icon-main-base"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M18.98 6.926L12.98 3.552C12.372 3.209 11.628 3.209 11.02 3.552L5.019 6.926C4.39 7.281 4 7.947 4 8.67V15.331C4 16.053 4.39 16.719 5.02 17.074L11.02 20.448C11.628 20.791 12.372 20.791 12.98 20.448L18.98 17.073C19.61 16.719 20 16.053 20 15.33V8.67C20 7.947 19.61 7.281 18.98 6.926Z" />
      <path d="M15 12C15 13.657 13.657 15 12 15C10.343 15 9 13.657 9 12C9 10.343 10.343 9 12 9C13.657 9 15 10.343 15 12Z" />
    </svg>
  )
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
              <SettingsGlyph />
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
          [
            <>
              <Swatch token="stroke-brand-focus" />
              <code>--shadow-part-focus-ring</code>
            </>,
            <>The 1px line, in <InlineCode>stroke-brand-focus</InlineCode></>,
          ],
          [
            <>
              <Swatch token="stroke-brand-base" />
              <code>--shadow-part-select-ring</code>
            </>,
            <>The 2px halo, in <InlineCode>stroke-brand-base</InlineCode></>,
          ],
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
