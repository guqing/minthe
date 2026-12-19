"use client"

import { useState } from "react"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  InlineCode,
  Prose,
  ProseCodeBlock,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const widthOptions = ["page", "page-medium", "page-small"] as const

const widths: Record<
  (typeof widthOptions)[number],
  { className: string; px: number }
> = {
  page: { className: "max-w-page", px: 1024 },
  "page-medium": { className: "max-w-page-medium", px: 768 },
  "page-small": { className: "max-w-page-small", px: 576 },
}

const layoutCode = `<html dir="rtl">
  <DirectionProvider direction="rtl">`

export function LayoutFoundation() {
  const [width, setWidth] =
    useState<(typeof widthOptions)[number]>("page-medium")

  const selected = widths[width]
  const selectedStyle = {
    insetInlineStart: `${((1440 - selected.px) / 2 / 1440) * 100}%`,
    width: `${(selected.px / 1440) * 100}%`,
  }

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Layout playground preview"
        minHeight="min-h-65"
        controls={[
          {
            type: "select",
            label: "width",
            value: width,
            options: widthOptions.map((value) => ({ label: value, value })),
            onChange: (value) =>
              setWidth(value as (typeof widthOptions)[number]),
          },
        ]}
      >
        <div className="flex w-150 max-w-full flex-col">
          <div className="flex justify-between gap-4 pb-2">
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              viewport 1440
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              <span dir="ltr">1024 / 768 / 576</span>
            </span>
          </div>
          <div className="relative h-45 overflow-clip rounded-6 bg-surface-main-surface-0 shadow-weak-no-inset">
            <span
              className="absolute inset-y-0 shadow-[inset_1px_0_0_var(--stroke-main-base),inset_-1px_0_0_var(--stroke-main-base)]"
              style={{ insetInlineStart: "14.444%", width: "71.111%" }}
            />
            <span
              className="absolute inset-y-0 shadow-[inset_1px_0_0_var(--stroke-main-base),inset_-1px_0_0_var(--stroke-main-base)]"
              style={{ insetInlineStart: "30%", width: "40%" }}
            />
            <div
              className="absolute inset-y-0 flex flex-col gap-1.5 bg-surface-main-surface-2 px-3 py-3.5 shadow-weak-no-inset"
              style={selectedStyle}
            >
              <span className="truncate font-mono text-13-mono text-text-main-strong">
                {selected.className}
              </span>
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                main column, centered
              </span>
            </div>
          </div>
          <div className="relative h-7">
            <div
              className="absolute top-1.5 flex flex-col items-center before:h-2.25 before:w-full before:border-x before:border-icon-main-weak"
              style={selectedStyle}
            >
              <span className="absolute top-1 h-px w-full bg-icon-main-weak" />
              <span className="-mt-px font-mono text-13-mono text-text-main-base">
                {selected.px}px
              </span>
            </div>
          </div>
        </div>
      </FoundationPlayground>

      <Heading as="h2" id="page-widths">Page widths</Heading>
      <Prose>
        The main column comes in three widths. Put{" "}
        <InlineCode>mx-auto w-full</InlineCode> and one of them on the page
        wrapper.
      </Prose>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["max-w-page", "1024px, the default page"],
          ["max-w-page-medium", "768px, a single settings column"],
          ["max-w-page-small", "576px, narrow pages such as notifications"],
        ]}
      />

      <Heading as="h2" id="breakpoints">Breakpoints</Heading>
      <Prose>
        Viewport breakpoints are the Tailwind defaults. Inside a component, use
        container queries.
      </Prose>
      <TextTable
        head={["Name", "Use"]}
        rows={[
          ["sm md lg", "640px, 768px, and 1024px"],
          ["xl 2xl", "1280px and 1536px"],
          ["@container", "Lets a part respond to its own width"],
          ["touch:", "Touch devices with no hover, where shortcut hints hide"],
        ]}
      />

      <Heading as="h2" id="direction">Direction</Heading>
      <Prose>
        Right-to-left (RTL) layout needs both the{" "}
        <InlineCode>dir</InlineCode> attribute and the provider. Base UI reads
        direction from <InlineCode>DirectionProvider</InlineCode>, not from the
        DOM. Without it, menus, selects, and drawers open on the wrong side and
        arrow keys run backward.
      </Prose>
      <ProseCodeBlock code={layoutCode} language="tsx" title="layout.tsx" />
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["ps-* me-* text-start", "Logical utilities, which flip by themselves"],
          ["rtl: ltr:", "For the rare part that must not flip"],
          ["rtl:rotate-180", "Arrows and chevrons you add yourself, which do not flip by themselves"],
        ]}
      />
    </FoundationContent>
  )
}
