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

type CurveName = "enter" | "sheet" | "height"

const curves: Record<CurveName, [number, number, number, number]> = {
  enter: [0.22, 1, 0.36, 1],
  sheet: [0.32, 0.72, 0, 1],
  height: [0.165, 0.84, 0.44, 1],
}

const roleCurve: Record<(typeof roleOptions)[number], CurveName> = {
  hover: "enter",
  popup: "enter",
  indicator: "enter",
  drawer: "sheet",
  height: "height",
}

const reducedMotionCode = `animate-spinner-linear
motion-reduce:animate-[spinner-linear_3s_linear_infinite]`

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
        Three curves cover almost everything. All of them start fast and settle
        slowly.
      </Prose>
      <FoundationStage
        label="Enter, sheet, and height curves"
        minHeight="min-h-70"
      >
        <div className="flex flex-wrap items-start justify-center gap-x-14 gap-y-6">
          {(["enter", "sheet", "height"] as const).map((name) => (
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
          ["cubic-bezier(0.22,1,0.36,1)", "Dialogs, segmented tabs, the segmented control, and toasts"],
          ["cubic-bezier(0.32,0.72,0,1)", "Drawers and bottom sheets"],
          ["cubic-bezier(0.165,0.84,0.44,1)", "Accordions, collapsibles, and other height changes"],
        ]}
      />

      <Heading as="h2" id="durations">Durations</Heading>
      <Prose>
        Minthe has no duration tokens. These values recur across the components.
      </Prose>
      <TextTable
        head={["Duration", "Use"]}
        rows={[
          ["150ms ease-out", "Color and state changes, underline tabs, and most exits"],
          ["200ms", "Height changes"],
          ["250ms", "Dialogs, segmented tabs, and the segmented control"],
          ["400ms", "The toast stack, and a side drawer opening"],
          ["450ms", "A bottom sheet"],
        ]}
      />

      <Heading as="h2" id="what-stays-still">What stays still</Heading>
      <Prose>
        Menus, selects, and tooltips open with no animation on desktop. Button
        fills change instantly.
      </Prose>
      <TextTable
        head={["Variant", "Use"]}
        rows={[
          ["max-sm:", "A menu animates only as a bottom sheet"],
          ["data-starting-style: data-ending-style:", "Enter and exit states, set by Base UI"],
        ]}
      />

      <Heading as="h2" id="reduced-motion">Reduced motion</Heading>
      <Prose>
        Every transition in Minthe turns off when the system asks for less
        motion. The spinner slows down instead of stopping, because a frozen
        spinner reads as a hung page. The skeleton shimmer stops. The toast
        countdown bar keeps running, so the toast still shows when it will close.
      </Prose>
      <ProseCodeBlock
        code={reducedMotionCode}
        language="classes"
        title="spinner.tsx"
      />
    </FoundationContent>
  )
}
