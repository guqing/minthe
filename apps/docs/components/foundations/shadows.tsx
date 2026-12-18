"use client"

import { useState } from "react"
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

const elevationOptions = ["weak", "base", "strong", "stronger"] as const

const elevationClass: Record<(typeof elevationOptions)[number], string> = {
  weak: "shadow-weak",
  base: "shadow-base",
  strong: "shadow-strong",
  stronger: "shadow-stronger",
}

const hairlineCode = `<div className="relative shadow-weak-no-inset after:absolute after:inset-0 after:rounded-box-8 after:shadow-(--shadow-part-inset)">`

export function ShadowsFoundation() {
  const [elevation, setElevation] =
    useState<(typeof elevationOptions)[number]>("strong")

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Shadow playground preview"
        minHeight="min-h-65"
        controls={[
          {
            type: "select",
            label: "elevation",
            value: elevation,
            options: elevationOptions.map((value) => ({ label: value, value })),
            onChange: (value) =>
              setElevation(value as (typeof elevationOptions)[number]),
          },
        ]}
      >
        <div
          className={`flex w-65 max-w-full flex-col gap-0.5 rounded-8 bg-surface-main-surface-2 px-4 py-3.5 ${elevationClass[elevation]}`}
        >
          <p className="text-14-bold text-text-main-strong">Invite sent</p>
          <p className="text-14-regular text-text-main-base">
            They get an email with a link.
          </p>
        </div>
      </FoundationPlayground>

      <Heading as="h2" id="elevation">Elevation</Heading>
      <Prose>
        Elevation has four steps, plus <InlineCode>shadow-toast</InlineCode>. The
        higher a part floats over the page, the more layers it stacks.
      </Prose>
      <FoundationStage label="Elevation steps" minHeight="min-h-60">
        <ul className="flex flex-wrap items-center justify-center gap-7">
          {elevationOptions.map((name) => (
            <li key={name} className="flex flex-col items-center gap-3">
              <span
                className={`h-21 w-32 shrink-0 rounded-8 bg-surface-main-surface-2 ${elevationClass[name]}`}
              />
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["shadow-weak", "Controls and cards at rest"],
          ["shadow-base", "Popovers, menus, and selects"],
          ["shadow-strong", "Dialogs"],
          ["shadow-stronger", "Drawers and large overlays"],
          ["shadow-toast", <>Toasts, the same layers as <InlineCode>shadow-stronger</InlineCode></>],
        ]}
      />

      <Heading as="h2" id="parts">Parts</Heading>
      <Prose>
        Every shadow stacks the same parts. The parts change per theme, so a
        class never needs a <InlineCode>dark:</InlineCode> variant.
      </Prose>
      <TextTable
        head={["Variable", "Use"]}
        rows={[
          ["--shadow-part-layer-1", "The closest, tightest layer"],
          ["--shadow-part-layer-2 -3 -4", "Softer layers farther out"],
          ["--shadow-part-border", "The hairline ring around the part"],
          ["--shadow-part-inset", "The light inner edge"],
        ]}
      />

      <Heading as="h2" id="states">States</Heading>
      <Prose>
        Some classes swap the ring for a state ring. They keep the lift, so the
        part does not jump.
      </Prose>
      <FoundationStage label="Shadow states" minHeight="min-h-50">
        <ul className="flex flex-wrap items-center justify-center gap-7">
          <li className="flex flex-col items-center gap-3">
            <span className="flex h-8 w-42.5 items-center gap-1.5 rounded-6 bg-surface-main-surface-2 px-2.5 text-14-regular text-text-main-strong shadow-weak-focus">
              acme-docs
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              weak-focus
            </span>
          </li>
          <li className="flex flex-col items-center gap-3">
            <span className="flex h-8 w-42.5 items-center gap-1.5 rounded-6 bg-surface-main-surface-2 px-2.5 text-14-regular text-text-main-strong shadow-weak-destructive">
              not a url
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              weak-destructive
            </span>
          </li>
          <li className="flex flex-col items-center gap-3">
            <span className="flex h-8 items-center justify-center rounded-6 bg-surface-brand-base px-2.5 text-14-bold text-text-main-on-brand shadow-weak-brand">
              Publish
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              weak-brand
            </span>
          </li>
        </ul>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["shadow-weak-focus", "A focused raised control"],
          ["shadow-weak-destructive", "An invalid field, and a focused destructive button"],
          ["shadow-weak-brand", "A brand fill, such as a checked box or a brand button"],
          ["shadow-weak-no-inset", <><InlineCode>shadow-weak</InlineCode> without the inner edge, for a frame whose children cover it</>],
        ]}
      />

      <Heading as="h2" id="hairlines">Hairlines</Heading>
      <Prose>
        Rings are box shadows, so they take no space. They are one device pixel
        wide on a 2× screen, and <InlineCode>--hairline</InlineCode> keeps them
        at one device pixel at any zoom.
      </Prose>
      <ProseCodeBlock code={hairlineCode} language="tsx" title="card-group.tsx" />
      <TextTable
        head={["Name", "Use"]}
        rows={[
          ["--hairline", "0.5px, and 0.34375px on 3× screens; the docs shell snaps it to a device pixel"],
          ["after:", "Move the inner edge here when children have their own fill"],
        ]}
      />
    </FoundationContent>
  )
}
