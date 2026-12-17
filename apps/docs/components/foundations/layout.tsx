"use client"

import { useState } from "react"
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

const widths = [
  { value: "page", label: "1024", className: "max-w-5xl", px: 1024 },
  { value: "medium", label: "768", className: "max-w-3xl", px: 768 },
  { value: "small", label: "576", className: "max-w-xl", px: 576 },
] as const

const breakpoints = [
  { name: "sm / md / lg", use: "640px, 768px, and 1024px" },
  { name: "xl / 2xl", use: "1280px and 1536px" },
  { name: "@container", use: "Lets a part respond to its own width" },
  { name: "touch:", use: "Touch devices with no hover, where shortcut hints hide" },
]

const directionCode = `<html dir="rtl">
  <DirectionProvider direction="rtl">`

export function LayoutFoundation() {
  const [widthKey, setWidthKey] = useState<string>("medium")
  const active = widths.find((item) => item.value === widthKey) ?? widths[1]
  const ratio = active.px / 1440

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Layout width preview" className="min-h-[240px]">
          <div className="flex w-full max-w-2xl flex-col items-center gap-4">
            <div className="flex w-full items-center justify-between font-mono text-meta-sm text-weak">
              <span>viewport 1440</span>
              <span>
                {active.className} · {active.px}px
              </span>
            </div>
            <div className="relative flex h-36 w-full items-stretch overflow-hidden rounded-lg border border-border bg-background">
              <div className="absolute inset-x-0 top-0 flex h-6 items-center border-b border-border bg-muted px-2 font-mono text-[0.65rem] text-weak">
                viewport
              </div>
              <div className="flex flex-1 items-center justify-center pt-6">
                <div
                  className="flex h-16 items-center justify-center rounded-md border border-dashed border-stroke-strong bg-card text-meta-sm text-foreground shadow-weak transition-[width] duration-200 motion-reduce:transition-none"
                  style={{ width: `${Math.max(ratio * 100, 38)}%` }}
                >
                  main column
                </div>
              </div>
            </div>
            <SegmentedControl
              value={[widthKey]}
              onValueChange={(values) => {
                if (values[0]) setWidthKey(values[0])
              }}
              aria-label="Page width"
            >
              {widths.map((width) => (
                <SegmentedControlItem key={width.value} value={width.value}>
                  {width.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="page-widths" title="Page widths">
        <Prose>
          The main column comes in three widths. Put{" "}
          <InlineCode>mx-auto w-full</InlineCode> and one of them on the page
          wrapper. The Minthe docs shell uses a wider outer frame and a{" "}
          <InlineCode>max-w-[720px]</InlineCode> reading column inside it.
        </Prose>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["max-w-5xl", "1024px, the default page"],
            ["max-w-3xl", "768px, a single settings column"],
            ["max-w-xl", "576px, narrow pages such as notifications"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="breakpoints" title="Breakpoints">
        <Prose>
          Viewport breakpoints are the Tailwind defaults. Inside a component,
          use container queries.
        </Prose>
        <PreviewStage label="Breakpoints" className="min-h-[140px] items-stretch">
          <div className="flex w-full flex-col justify-center gap-3">
            {[
              { name: "sm", px: 640, percent: 42 },
              { name: "md", px: 768, percent: 50 },
              { name: "lg", px: 1024, percent: 68 },
              { name: "xl", px: 1280, percent: 85 },
              { name: "2xl", px: 1536, percent: 100 },
            ].map((bp) => (
              <div key={bp.name} className="flex items-center gap-3">
                <span className="w-10 font-mono text-meta-sm text-weak">
                  {bp.name}
                </span>
                <div className="h-2 flex-1 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-brand"
                    style={{ width: `${bp.percent}%` }}
                  />
                </div>
                <span className="w-14 text-right font-mono text-meta-sm text-weak">
                  {bp.px}px
                </span>
              </div>
            ))}
          </div>
        </PreviewStage>
        <ProseTable head={["Name", "Use"]} rows={breakpoints.map((bp) => [bp.name, bp.use])} />
      </FoundationSection>

      <FoundationSection id="direction" title="Direction">
        <Prose>
          Right-to-left (RTL) layout needs both the{" "}
          <InlineCode>dir</InlineCode> attribute and the provider. Base UI reads
          direction from <InlineCode>DirectionProvider</InlineCode>, not from
          the DOM. Without it, menus, selects, and drawers open on the wrong
          side and arrow keys run backward.
        </Prose>
        <ProseCodeBlock code={directionCode} language="tsx" />
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["ps-* / me-* / text-start", "Logical utilities, which flip by themselves"],
            ["rtl: / ltr:", "For the rare part that must not flip"],
            ["rtl:rotate-180", "Arrows and chevrons you add yourself, which do not flip by themselves"],
          ]}
        />
      </FoundationSection>
    </>
  )
}
