"use client"

import { useState } from "react"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  Prose,
  ProseCodeBlock,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const roleOptions = ["hover", "popup", "indicator", "drawer", "height"] as const

type CurveName = "ease-out" | "ease" | "linear"

const curves: Record<CurveName, [number, number, number, number]> = {
  "ease-out": [0, 0, 0.2, 1],
  ease: [0.4, 0, 0.2, 1],
  linear: [0, 0, 1, 1],
}

const roleCurve: Record<(typeof roleOptions)[number], CurveName> = {
  hover: "ease",
  popup: "ease-out",
  indicator: "ease-out",
  drawer: "ease-out",
  height: "ease-out",
}

const reducedMotionCode = `@media (prefers-reduced-motion: reduce) {
  [data-slot="skeleton"] { animation: none; }
  [data-slot="spinner"] { animation: none; }
}`

function CurveChart({
  curve,
  width = 160,
  height = 160,
}: {
  curve: CurveName
  width?: number
  height?: number
}) {
  const [x1, y1, x2, y2] = curves[curve]
  const bottom = height - 0.5
  const top = 0.5
  const start = 0.5
  const end = width - 0.5
  const control1x = start + x1 * (end - start)
  const control1y = bottom - y1 * (bottom - top)
  const control2x = start + x2 * (end - start)
  const control2y = bottom - y2 * (bottom - top)

  return (
    <svg
      aria-hidden="true"
      className="shrink-0 overflow-visible"
      fill="none"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
    >
      <rect
        className="fill-surface-main-surface-0"
        height={height - 1}
        rx="2"
        width={width - 1}
        x="0.5"
        y="0.5"
      />
      <path
        className="stroke-stroke-main-weak"
        d={`M${width * 0.25 + 0.5} 0V${height}M0 ${height * 0.25 + 0.5}H${width}`}
      />
      <path
        className="stroke-stroke-main-weak"
        d={`M${width * 0.5 + 0.5} 0V${height}M0 ${height * 0.5 + 0.5}H${width}`}
      />
      <path
        className="stroke-stroke-main-weak"
        d={`M${width * 0.75 + 0.5} 0V${height}M0 ${height * 0.75 + 0.5}H${width}`}
      />
      <rect
        className="stroke-stroke-main-base"
        height={height - 1}
        rx="2"
        width={width - 1}
        x="0.5"
        y="0.5"
      />
      <path
        className="stroke-icon-main-weaker"
        d={`M${start} ${bottom}L${control1x} ${control1y}M${end} ${top}L${control2x} ${control2y}`}
        strokeLinecap="round"
      />
      <path
        className="stroke-text-main-strong"
        d={`M${start} ${bottom}C${control1x} ${control1y} ${control2x} ${control2y} ${end} ${top}`}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <circle
        className="fill-surface-main-surface-1 stroke-icon-main-weak"
        cx={control1x}
        cy={control1y}
        r="3"
        strokeWidth="1.25"
      />
      <circle
        className="fill-surface-main-surface-1 stroke-icon-main-weak"
        cx={control2x}
        cy={control2y}
        r="3"
        strokeWidth="1.25"
      />
      <circle className="fill-text-main-strong" cx={start} cy={bottom} r="2.5" />
      <circle className="fill-text-main-strong" cx={end} cy={top} r="2.5" />
    </svg>
  )
}

export function MotionFoundation() {
  const [role, setRole] = useState<(typeof roleOptions)[number]>("popup")

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Motion playground preview"
        minHeight="min-h-75"
        controls={[
          {
            type: "select",
            label: "role",
            value: role,
            options: roleOptions.map((value) => ({ label: value, value })),
            onChange: (value) =>
              setRole(value as (typeof roleOptions)[number]),
          },
        ]}
      >
        <div className="flex flex-col items-center gap-3">
          <CurveChart curve={roleCurve[role]} width={176} height={176} />
          <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
            {role}
          </span>
        </div>
      </FoundationPlayground>

      <Heading as="h2" id="curves">Curves</Heading>
      <Prose>
        Three curves cover everything that moves. Components use Tailwind&apos;s
        default timing function unless they set one.
      </Prose>
      <FoundationStage
        label="Timing curves"
        minHeight="min-h-70"
      >
        <div className="flex flex-wrap items-start justify-center gap-x-14 gap-y-6">
          {(["ease-out", "ease", "linear"] as const).map((name) => (
            <div key={name} className="flex flex-col items-center gap-3">
              <CurveChart curve={name} />
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                {name}
              </span>
            </div>
          ))}
        </div>
      </FoundationStage>
      <TextTable
        head={["Curve", "Use"]}
        rows={[
          ["cubic-bezier(0,0,0.2,1)", "Toasts, drawers, and accordion or collapsible height changes"],
          ["cubic-bezier(0.4,0,0.2,1)", "Buttons, fields, switches, and other color and transform transitions"],
          ["linear", "Spinner rotation and the skeleton pulse"],
        ]}
      />

      <Heading as="h2" id="durations">Durations</Heading>
      <Prose>
        Minthe has no duration tokens. These values are set by the components.
      </Prose>
      <TextTable
        head={["Duration", "Use"]}
        rows={[
          ["100ms", "Dialog and alert dialog backdrops"],
          ["150ms", "Buttons, fields, switches, checkboxes, and other color changes"],
          ["200ms", "Toasts, drawer backdrops, accordion and collapsible height, and disclosure icons"],
          ["300ms", "The drawer slide"],
          ["2s", "The skeleton pulse, Tailwind's animate-pulse"],
        ]}
      />

      <Heading as="h2" id="what-stays-still">What stays still</Heading>
      <Prose>
        Menus, selects, popovers, and tooltips swap instantly. Dialog content
        has no enter animation; only its backdrop fades.
      </Prose>
      <TextTable
        head={["Variant", "Use"]}
        rows={[
          ["Button", "Its fill changes over 150ms with Tailwind's default easing"],
          ["Dialog", "The backdrop fades for 100ms; the panel appears at once"],
          ["Toast", "Slides and fades for 200ms ease-out"],
        ]}
      />

      <Heading as="h2" id="reduced-motion">Reduced motion</Heading>
      <Prose>
        Minthe does not ship a reduced-motion mode yet. Skeletons keep pulsing,
        spinners keep spinning, and toasts and drawers keep their transitions
        when the system asks for less motion. The docs shell turns off its own
        transitions, but the component library does not.
      </Prose>
      <Prose>
        If your app must respect the setting, add the overrides yourself and
        replace a spinner with static text when the wait is long.
      </Prose>
      <ProseCodeBlock
        code={reducedMotionCode}
        language="css"
        title="globals.css"
      />
      <Prose>
        Disable the skeleton and spinner animations at minimum. The toast and
        drawer still announce their state through text, so their transitions are
        safe to leave on.
      </Prose>
    </FoundationContent>
  )
}
