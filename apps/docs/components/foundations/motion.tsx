"use client"

import { useState } from "react"
import { Play, RotateCcw } from "lucide-react"
import { Button } from "@minthe/ui/button"
import { Spinner } from "@minthe/ui/spinner"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"
import {
  FoundationSection,
  PreviewStage,
  Prose,
  ProseCodeBlock,
  ProseTable,
} from "@/components/foundations/foundation-primitives"

const motions = {
  popup: {
    label: "popup",
    duration: 250,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  sheet: {
    label: "sheet",
    duration: 400,
    easing: "cubic-bezier(0.32, 0.72, 0, 1)",
  },
  height: {
    label: "height",
    duration: 200,
    easing: "cubic-bezier(0.165, 0.84, 0.44, 1)",
  },
} as const

type MotionKey = keyof typeof motions

const reducedMotionCode =
  "animate-spin motion-reduce:animate-[spin_3s_linear_infinite]"

export function MotionFoundation() {
  const [mode, setMode] = useState<MotionKey>("popup")
  const [open, setOpen] = useState(true)
  const active = motions[mode]

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Motion preview" className="min-h-[240px]">
          <div className="flex w-full max-w-md flex-col items-center gap-5">
            <div className="flex h-28 w-full items-center justify-center overflow-hidden rounded-lg bg-background">
              <div
                aria-hidden="true"
                className="rounded-lg border border-border bg-card shadow-strong motion-reduce:transition-none"
                style={
                  mode === "height"
                    ? {
                        width: "220px",
                        height: open ? "72px" : "0px",
                        opacity: open ? 1 : 0,
                        overflow: "hidden",
                        transitionProperty: "height, opacity",
                        transitionDuration: `${active.duration}ms`,
                        transitionTimingFunction: active.easing,
                      }
                    : mode === "sheet"
                      ? {
                          width: "220px",
                          height: "64px",
                          opacity: open ? 1 : 0,
                          transform: open ? "translateX(0)" : "translateX(32px)",
                          transitionProperty: "transform, opacity",
                          transitionDuration: `${active.duration}ms`,
                          transitionTimingFunction: active.easing,
                        }
                      : {
                          width: "220px",
                          height: "64px",
                          opacity: open ? 1 : 0,
                          transform: open
                            ? "translateY(0) scale(1)"
                            : "translateY(8px) scale(0.96)",
                          transitionProperty: "transform, opacity",
                          transitionDuration: `${active.duration}ms`,
                          transitionTimingFunction: active.easing,
                        }
                }
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <SegmentedControl
                value={[mode]}
                onValueChange={(values) => {
                  if (values[0]) {
                    setMode(values[0] as MotionKey)
                    setOpen(true)
                  }
                }}
                aria-label="Motion sample"
              >
                {(Object.keys(motions) as MotionKey[]).map((key) => (
                  <SegmentedControlItem key={key} value={key}>
                    {motions[key].label}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
              <Button
                variant="secondary"
                size="small"
                onClick={() => {
                  if (open) {
                    setOpen(false)
                  } else {
                    setOpen(true)
                  }
                }}
              >
                {open ? <RotateCcw /> : <Play />}
                {open ? "Reset" : "Play"}
              </Button>
            </div>
            <span className="font-mono text-meta-sm text-weak">
              {active.duration}ms · {active.easing}
            </span>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="curves" title="Curves">
        <Prose>
          Three curves cover almost everything. All of them start fast and
          settle slowly.
        </Prose>
        <ProseTable
          head={["Curve", "Use"]}
          rows={[
            ["cubic-bezier(0.22, 1, 0.36, 1)", "Dialogs, segmented tabs, the segmented control, and toasts"],
            ["cubic-bezier(0.32, 0.72, 0, 1)", "Drawers and bottom sheets"],
            ["cubic-bezier(0.165, 0.84, 0.44, 1)", "Accordions, collapsibles, and other height changes"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="durations" title="Durations">
        <Prose>
          Minthe has no duration tokens. These values recur across the
          components.
        </Prose>
        <ProseTable
          head={["Duration", "Use"]}
          rows={[
            ["150ms ease-out", "Color and state changes, underline tabs, and most exits"],
            ["200ms", "Height changes"],
            ["250ms", "Dialogs, segmented tabs, and the segmented control"],
            ["400ms", "The toast stack, and a side drawer opening"],
            ["450ms", "A bottom sheet"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="what-stays-still" title="What stays still">
        <Prose>
          Menus, selects, and tooltips open with no animation on desktop.
          Button fills change instantly.
        </Prose>
        <ProseTable
          head={["Variant", "Use"]}
          rows={[
            ["max-sm:", "A menu animates only as a bottom sheet"],
            ["data-[starting-style]: / data-[ending-style]:", "Enter and exit states, set by Base UI"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="reduced-motion" title="Reduced motion">
        <Prose>
          Every transition in Minthe turns off when the system asks for less
          motion. The spinner slows down instead of stopping, because a frozen
          spinner reads as a hung page. The skeleton shimmer stops. The toast
          countdown bar keeps running, so the toast still shows when it will
          close.
        </Prose>
        <ProseCodeBlock code={reducedMotionCode} language="tsx" />
        <PreviewStage label="Reduced motion spinner" className="min-h-[120px]">
          <div className="flex items-center gap-3 text-body text-muted-foreground">
            <Spinner />
            <span>Loading respects prefers-reduced-motion.</span>
          </div>
        </PreviewStage>
      </FoundationSection>
    </>
  )
}
