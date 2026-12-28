"use client"

import { useState } from "react"
import { Button, type ButtonVariant } from "@minthe-ui/ui/button"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  Prose,
  ProseCodeBlock,
  Swatch,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const variantOptions = ["primary", "secondary", "ghost", "brand"] as const

const hoverClass: Record<(typeof variantOptions)[number], string> = {
  primary:
    "bg-hover-inverse-weak-surface-main-inverse text-text-main-on-inverse shadow-weak",
  secondary:
    "bg-hover-base-surface-main-surface-2 text-text-main-strong shadow-weak",
  ghost: "bg-surface-hover-base text-text-main-base",
  brand: "bg-brand/90 text-brand-foreground shadow-weak",
}

const guardCode = `not-data-disabled:not-aria-busy:hover:bg-surface-hover-base`

export function HoverFoundation() {
  const [variant, setVariant] =
    useState<(typeof variantOptions)[number]>("secondary")

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Hover playground preview"
        minHeight="min-h-55"
        controls={[
          {
            type: "select",
            label: "variant",
            value: variant,
            options: variantOptions.map((value) => ({ label: value, value })),
            onChange: (value) =>
              setVariant(value as (typeof variantOptions)[number]),
          },
        ]}
      >
        <Button variant={variant as ButtonVariant} size="base" className="cursor-interactive">
          Deploy
        </Button>
      </FoundationPlayground>

      <Heading as="h2" id="two-kinds">Two kinds</Heading>
      <Prose>
        A filled part mixes a little ink into its own color. A transparent part
        gets a flat overlay.
      </Prose>
      <FoundationStage
        label="Buttons at rest and on hover"
        minHeight="min-h-50"
      >
        <div className="flex flex-wrap items-start justify-center gap-x-10 gap-y-6">
          {(["primary", "secondary", "ghost"] as const).map((name) => (
            <div key={name} className="flex flex-col items-center gap-3">
              <div className="flex gap-2.5">
                <Button
                  variant={name}
                  size="base"
                  className="cursor-interactive"
                >
                  Save
                </Button>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 items-center justify-center gap-0.5 rounded-6 px-2.5 py-1.5 text-14-bold whitespace-nowrap select-none ${hoverClass[name]}`}
                >
                  <span className="px-1">Save</span>
                </span>
              </div>
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                {name}
              </span>
            </div>
          ))}
        </div>
      </FoundationStage>
      <TextTable
        caption="Mix into the fill"
        head={["Class", "Use"]}
        rows={[
          ["bg-hover-base-*", "Secondary buttons and fields, 2%"],
          ["bg-hover-base-strong-*", "4%"],
          ["bg-hover-inverse-weak-*", "Primary and brand fills, 8%"],
          ["bg-hover-inverse-*", "32%"],
        ]}
      />
      <TextTable
        caption="Flat overlay"
        head={["Class", "Use"]}
        rows={[
          [
            <>
              <Swatch token="surface-hover-base" />
              <code>bg-surface-hover-base</code>
            </>,
            "Ghost buttons and list rows, 2%",
          ],
          [
            <>
              <Swatch token="surface-hover-base-strong" />
              <code>bg-surface-hover-base-strong</code>
            </>,
            "A stronger overlay, 5% in light and 4% in dark",
          ],
        ]}
      />

      <Heading as="h2" id="guard-every-hover">Guard every hover</Heading>
      <Prose>
        A hover must not fire on a disabled part. Put the guard in front of
        every hover class.
      </Prose>
      <ProseCodeBlock code={guardCode} language="classes" title="row.tsx" />
      <TextTable
        head={["Variant", "Use"]}
        rows={[
          ["not-data-disabled:", "Required on every hover"],
          ["not-aria-busy:", "Also for parts that load"],
          ["not-data-active:", "Also for parts that can be selected"],
        ]}
      />

      <Heading as="h2" id="timing">Timing</Heading>
      <Prose>Hover starts at once. Only tooltips have an open delay.</Prose>
      <TextTable
        head={["Time", "Use"]}
        rows={[
          ["0ms", "Button fills change instantly"],
          ["150ms", "Other color changes, and the tooltip delay"],
          ["400ms", "After one tooltip closes, the next opens with no delay within this window"],
        ]}
      />
    </FoundationContent>
  )
}
