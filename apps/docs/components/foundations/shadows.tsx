"use client"

import { useState } from "react"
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

const elevations = [
  { value: "weak", className: "shadow-weak", use: "Controls and cards at rest" },
  { value: "base", className: "shadow-base", use: "Popovers, menus, and selects" },
  { value: "strong", className: "shadow-strong", use: "Dialogs" },
  { value: "stronger", className: "shadow-stronger", use: "Drawers and large overlays" },
] as const

const hairlineCode = `<div className="relative rounded-lg shadow-weak-no-inset after:absolute after:inset-0 after:rounded-lg after:shadow-(--shadow-part-inset)">`

export function ShadowsFoundation() {
  const [elevation, setElevation] = useState<string>("base")
  const active = elevations.find((item) => item.value === elevation) ?? elevations[1]

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Shadow elevation preview" className="min-h-[220px]">
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <div className={cn("flex w-full flex-col gap-1 rounded-lg border border-border bg-card p-4", active.className)}>
              <span className="text-body-lg-strong text-foreground">Invite sent</span>
              <span className="text-body text-muted-foreground">
                They get an email with a link.
              </span>
            </div>
            <SegmentedControl
              value={[elevation]}
              onValueChange={(values) => {
                if (values[0]) setElevation(values[0])
              }}
              aria-label="Shadow elevation"
            >
              {elevations.map((item) => (
                <SegmentedControlItem key={item.value} value={item.value}>
                  {item.value}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="elevation" title="Elevation">
        <Prose>
          Elevation has four steps, plus <InlineCode>shadow-toast</InlineCode>.
          The higher a part floats over the page, the more layers it stacks.
        </Prose>
        <PreviewStage label="Shadow elevation scale" className="min-h-[240px]">
          <div className="grid w-full max-w-2xl gap-5 sm:grid-cols-2">
            {elevations.map((item) => (
              <div
                key={item.value}
                className={cn(
                  "flex flex-col gap-1 rounded-lg bg-card p-4",
                  item.className
                )}
              >
                <code className="font-mono text-code-sm text-foreground">
                  {item.className}
                </code>
                <span className="text-meta-sm text-weak">{item.value}</span>
              </div>
            ))}
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["shadow-weak", "Controls and cards at rest"],
            ["shadow-base", "Popovers, menus, and selects"],
            ["shadow-strong", "Dialogs"],
            ["shadow-stronger", "Drawers and large overlays"],
            ["shadow-toast", "Toasts, the same layers as shadow-stronger"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="parts" title="Parts">
        <Prose>
          Every shadow stacks the same parts. The parts change per theme, so a
          class never needs a <InlineCode>dark:</InlineCode> variant.
        </Prose>
        <PreviewStage label="Shadow layers" className="min-h-[160px]">
          <div className="flex flex-col items-center gap-3">
            <div className="flex size-32 items-center justify-center rounded-xl bg-card text-label text-foreground shadow-strong">
              shadow-strong
            </div>
            <span className="font-mono text-meta-sm text-weak">
              4 layers + border + inset
            </span>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Variable", "Use"]}
          rows={[
            ["--shadow-part-layer-1", "The closest, tightest layer"],
            ["--shadow-part-layer-2 / -3 / -4", "Softer layers farther out"],
            ["--shadow-part-border", "The hairline ring around the part"],
            ["--shadow-part-inset", "The light inner edge"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="states" title="States">
        <Prose>
          Some classes swap the ring for a state ring. They keep the lift, so
          the part does not jump.
        </Prose>
        <PreviewStage label="Shadow state rings" className="min-h-[180px]">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-8 w-48 items-center rounded-md bg-surface-raised px-2.5 text-body text-foreground shadow-weak-focus">
                acme-docs
              </div>
              <span className="font-mono text-meta-sm text-weak">weak-focus</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-8 w-48 items-center rounded-md bg-surface-raised px-2.5 text-body text-destructive shadow-weak-destructive">
                not a url
              </div>
              <span className="font-mono text-meta-sm text-weak">
                weak-destructive
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-8 w-48 items-center justify-center rounded-md bg-brand px-2.5 text-label text-brand-foreground shadow-weak-brand">
                Publish
              </div>
              <span className="font-mono text-meta-sm text-weak">weak-brand</span>
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["shadow-weak-focus", "A focused raised control"],
            ["shadow-weak-destructive", "An invalid field, and a focused destructive button"],
            ["shadow-weak-brand", "A brand fill, such as a checked box or a brand button"],
            ["shadow-weak-no-inset", "shadow-weak without the inner edge, for a frame whose children cover it"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="hairlines" title="Hairlines">
        <Prose>
          Rings are box shadows, so they take no space. They are one device
          pixel wide on a 2× screen, and <InlineCode>--hairline</InlineCode>{" "}
          keeps them at 0.5px at any zoom.
        </Prose>
        <ProseCodeBlock code={hairlineCode} language="tsx" />
        <PreviewStage label="Hairline frame" className="min-h-[120px]">
          <div className="relative flex size-32 items-center justify-center rounded-lg bg-card text-label text-foreground shadow-weak-no-inset after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:shadow-(--shadow-part-inset)">
            frame
          </div>
        </PreviewStage>
        <ProseTable
          head={["Name", "Use"]}
          rows={[
            ["--hairline", "0.5px at 1× and 2×, and scales down on 3× screens"],
            ["after:", "Move the inner edge here when children have their own fill"],
          ]}
        />
      </FoundationSection>
    </>
  )
}
