"use client"

import Link from "next/link"
import { useState, type CSSProperties } from "react"
import { Button } from "@minthe-ui/ui/button"
import { Input } from "@minthe-ui/ui/input"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  Prose,
  ProseCodeBlock,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const cursorOptions = [
  { value: "default", label: "default" },
  { value: "pointer", label: "pointer" },
] as const

const cursorCode = `:root {
  --cursor-interactive: pointer;
}`

const cursorIconClass =
  "pointer-events-none absolute z-1 drop-shadow-[0_1px_1px_rgb(0_0_0/0.45)] transition-opacity duration-150 group-hover/cursors:opacity-0 motion-reduce:transition-none"

function ArrowCursor() {
  return (
    <svg
      aria-hidden="true"
      className={cursorIconClass}
      height="23"
      style={{ left: "62%", marginLeft: -4, marginTop: -4, top: "62%" }}
      viewBox="0 0 17 23"
      width="17"
    >
      <path
        d="M8.25 17.90C7.65 16.47 7.13 15.30 7.10 15.30C7.06 15.30 6.33 15.98 5.47 16.81L3.90 18.32L3.90 10.33L3.90 2.35L9.65 8.10L15.40 13.85L13.16 13.90L10.92 13.95L11.44 15.25C11.73 15.96 12.20 17.10 12.48 17.78L12.99 19.01L12.77 19.09C12.65 19.14 11.86 19.48 11.02 19.84C10.17 20.20 9.45 20.50 9.42 20.50C9.38 20.50 8.86 19.33 8.25 17.90Z"
        fill="#fff"
        fillRule="evenodd"
      />
      <path
        d="M9.77 18.96C9.33 17.89 7.48 13.54 7.44 13.51C7.42 13.48 6.86 13.99 6.21 14.63C5.56 15.27 5.00 15.80 4.97 15.80C4.93 15.80 4.90 13.31 4.90 10.28L4.90 4.75L8.95 8.80L13.00 12.85L11.20 12.88C10.21 12.89 9.40 12.92 9.40 12.94C9.40 12.97 9.89 14.16 10.50 15.60C11.11 17.04 11.60 18.25 11.60 18.28C11.60 18.32 11.20 18.51 10.71 18.71L9.81 19.08L9.77 18.96Z"
        fillRule="evenodd"
      />
    </svg>
  )
}

const handPath =
  "M0 0C-.284 .359-.629 1.093-1.243 1.984-1.591 2.488-2.454 3.437-2.711 3.919-2.934 4.345-2.91 4.536-2.857 4.889-2.763 5.517-2.119 6.006-1.432 5.94-.913 5.891-.473 5.548-.077 5.224 .162 5.029 .456 4.65 .633 4.436 .796 4.24 .836 4.159 1.01 3.927 1.24 3.62 1.312 3.468 1.224 3.806 1.153 4.302 1.037 5.149 .869 5.898 .741 6.466 .71 6.555 .588 6.991 .459 7.455 .393 7.78 .272 8.272 .188 8.62 .037 9.331-.004 9.731-.061 10.278-.091 11.17 .26 11.58 .535 11.901 1.166 11.998 1.557 11.8 2.069 11.541 2.36 10.797 2.493 10.5 2.732 9.966 2.88 9.349 3.009 8.539 3.173 7.508 3.475 6.077 3.485 5.776 3.509 6.145 3.417 6.922 3.481 7.276 3.539 7.597 3.809 7.97 4.147 8.071 4.433 8.156 4.768 8.187 5.063 8.126 5.376 8.062 5.706 7.838 5.829 7.627 6.191 7.003 6.198 5.728 6.213 5.796 6.299 6.172 6.284 7.025 6.497 7.38 6.637 7.614 6.994 7.825 7.184 7.859 7.478 7.911 7.839 7.927 8.148 7.867 8.397 7.818 8.734 7.522 8.825 7.38 9.043 7.036 9.167 6.063 9.204 5.722 9.219 5.581 9.278 6.114 9.497 6.458 9.903 7.097 11.34 7.221 11.395 5.819 11.42 5.165 11.415 5.195 11.415 4.755 11.415 4.238 11.403 3.927 11.375 3.553 11.344 3.153 11.258 2.249 11.133 1.811 11.047 1.51 10.762 .833 10.481 .427 10.481 .427 9.407-.823 9.29-1.386 9.172-1.948 9.211-1.952 9.188-2.351 9.165-2.749 9.309-3.273 9.309-3.273 9.309-3.273 8.507-3.377 8.075-3.308 7.684-3.245 7.2-2.467 7.075-2.229 6.903-1.901 6.536-1.964 6.393-2.206 6.168-2.589 5.684-3.276 5.342-3.319 4.674-3.403 3.288-3.35 2.203-3.339 2.203-3.339 2.388-2.328 1.976-1.981 1.671-1.722 1.146-1.197 .832-.921Z"

function HandCursor() {
  return (
    <svg
      aria-hidden="true"
      className={cursorIconClass}
      height="32"
      style={{ left: "58%", marginLeft: -13, marginTop: -8, top: "64%" }}
      viewBox="0 0 32 32"
      width="32"
    >
      <path d={handPath} fill="#fff" transform="matrix(1,0,0,-1,11.3315,20.3799)" />
      <path
        d={handPath}
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth=".75"
        transform="matrix(1,0,0,-1,11.3315,20.3799)"
      />
      <path d="M0 0V3.459" fill="none" stroke="#000" strokeLinecap="round" strokeWidth=".75" transform="matrix(1,0,0,-1,19.5664,20.7344)" />
      <path d="M0 0-.016 3.473" fill="none" stroke="#000" strokeLinecap="round" strokeWidth=".75" transform="matrix(1,0,0,-1,17.5508,20.746102)" />
      <path d="M0 0 .021-3.426" fill="none" stroke="#000" strokeLinecap="round" strokeWidth=".75" transform="matrix(1,0,0,-1,15.5547,17.304699)" />
    </svg>
  )
}

function NotAllowedCursor() {
  return (
    <svg
      aria-hidden="true"
      className={cursorIconClass}
      height="40"
      style={{ left: "62%", marginLeft: -5, marginTop: -5, top: "62%" }}
      viewBox="0 0 28 40"
      width="28"
    >
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="cursor-not-allowed-fill"
          x1="0"
          x2="0"
          y1="16"
          y2="34"
        >
          <stop offset="0" stopColor="#f0f0f0" />
          <stop offset="1" stopColor="#d6d6d6" />
        </linearGradient>
      </defs>
      <path d="M0 0V16.015L11.591 4.396H4.55L4.399 4.272Z" fill="#fff" transform="matrix(1,0,0,-1,4,18.4219)" />
      <path d="M0 0V-11.188L2.969-8.322 3.129-8.183H8.165Z" transform="matrix(1,0,0,-1,5,4.813999)" />
      <path
        d="M5 15C5 10.03 9.03 6 14 6 18.97 6 23 10.03 23 15 23 19.971 18.97 24 14 24 9.03 24 5 19.971 5 15M9.826 20.61C10.993 21.479 12.434 22 14 22 17.866 22 21 18.866 21 15 21 13.433 20.48 11.992 19.61 10.826ZM7 15C7 16.578 7.529 18.029 8.409 19.199L18.199 9.409C17.028 8.528 15.577 8 14 8 10.134 8 7 11.134 7 15"
        fill="url(#cursor-not-allowed-fill)"
        transform="matrix(1,0,0,-1,0,40)"
      />
    </svg>
  )
}

function TextCursor() {
  return (
    <svg
      aria-hidden="true"
      className={cursorIconClass}
      height="18"
      style={{ left: "48%", marginLeft: -4, marginTop: -9, top: "50%" }}
      viewBox="0 0 9 18"
      width="9"
    >
      <path
        d="M0.72 17.60C0.41 17.47 0.28 17.05 0.32 16.31L0.36 15.67L0.59 15.49C0.72 15.38 0.98 15.30 1.19 15.30C2.07 15.30 2.86 14.88 3.19 14.23L3.30 14.01L3.30 12.37L3.30 10.74L2.93 10.64L2.55 10.55L2.43 10.30C2.27 9.98 2.27 9.02 2.43 8.70L2.55 8.45L2.93 8.36L3.30 8.26L3.30 6.10L3.30 3.93L3.07 3.59C2.76 3.12 2.14 2.81 1.35 2.71C0.96 2.67 0.62 2.57 0.52 2.47L0.36 2.30L0.32 1.62L0.29 0.95L0.42 0.70C0.50 0.56 0.70 0.41 0.89 0.36L1.22 0.26L1.99 0.39C2.88 0.54 3.57 0.79 4.11 1.15L4.50 1.40L4.89 1.15C5.43 0.79 6.12 0.54 7.01 0.39L7.78 0.26L8.11 0.36C8.31 0.42 8.50 0.56 8.57 0.70C8.73 1.02 8.73 1.98 8.57 2.30L8.45 2.55L8.10 2.62C7.91 2.66 7.49 2.74 7.17 2.80C6.55 2.92 6.09 3.24 5.85 3.71L5.70 3.99L5.70 6.13L5.70 8.26L6.07 8.36L6.45 8.45L6.57 8.70C6.73 9.02 6.73 9.98 6.57 10.30L6.45 10.55L6.07 10.64L5.70 10.74L5.70 12.37L5.70 14.01L5.85 14.29C6.09 14.76 6.55 15.08 7.17 15.20C7.49 15.26 7.91 15.34 8.10 15.38L8.45 15.45L8.57 15.70C8.73 16.02 8.73 16.98 8.57 17.30C8.50 17.44 8.31 17.58 8.11 17.64L7.78 17.74L7.01 17.61C6.12 17.46 5.43 17.21 4.88 16.85L4.49 16.59L4.20 16.80C3.74 17.13 3.09 17.38 2.31 17.55C1.50 17.72 1.06 17.73 0.72 17.60Z"
        fill="#fff"
        fillRule="evenodd"
      />
      <path
        d="M1.00 16.53L1.00 16.04L1.71 15.92C2.52 15.78 2.92 15.60 3.38 15.17L3.71 14.86L3.85 14.36L4.00 13.86L4.00 11.93L4.00 10.00L3.50 10.00L3.00 10.00L3.00 9.50L3.00 9.00L3.50 9.00L4.00 9.00L4.00 6.51L4.00 4.03L3.85 3.59C3.55 2.75 2.89 2.28 1.71 2.08L1.00 1.96L1.00 1.47L1.00 0.97L1.64 1.04C2.74 1.15 3.45 1.45 4.12 2.09L4.50 2.44L4.87 2.09C5.55 1.45 6.26 1.15 7.36 1.04L8.00 0.97L8.00 1.47L8.00 1.97L7.42 2.04C6.30 2.17 5.45 2.75 5.15 3.59L5.00 4.03L5.00 6.51L5.00 9.00L5.50 9.00L6.00 9.00L6.00 9.50L6.00 10.00L5.50 10.00L5.00 10.00L5.00 11.91C5.00 12.96 5.05 14.01 5.11 14.25C5.34 15.16 6.24 15.82 7.44 15.96L8.00 16.03L8.00 16.53L8.00 17.03L7.36 16.96C6.26 16.85 5.55 16.55 4.88 15.91L4.50 15.56L4.12 15.91C3.45 16.55 2.74 16.85 1.64 16.96L1.00 17.03L1.00 16.53Z"
        fillRule="evenodd"
      />
    </svg>
  )
}

export function CursorFoundation() {
  const [cursor, setCursor] = useState<"default" | "pointer">("default")

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Cursor playground preview"
        minHeight="min-h-60"
        controls={[
          {
            type: "segmented",
            label: "--cursor-interactive",
            value: cursor,
            options: cursorOptions.map((option) => ({
              label: option.label,
              value: option.value,
            })),
            onChange: (value) => setCursor(value as "default" | "pointer"),
          },
        ]}
      >
        <div
          className="group/cursors flex flex-wrap items-center justify-center gap-x-14 gap-y-4"
          style={{ "--cursor-interactive": cursor } as CSSProperties}
        >
          <div className="relative flex w-30 justify-center">
            <Button variant="secondary" size="base">Deploy</Button>
            <ArrowCursor />
          </div>
          <div className="relative flex w-35 justify-center">
            <Link
              href="/docs/foundations/cursor"
              className="text-text-main-strong no-underline"
            >
              <span className="border-b border-stroke-main-strong pb-[0.1667em]">
                Read the docs
              </span>
            </Link>
            <HandCursor />
          </div>
        </div>
      </FoundationPlayground>

      <Heading as="h2" id="which-cursor">Which cursor</Heading>
      <Prose>
        Controls keep the arrow, as in a native app. Only links show the hand.
      </Prose>
      <FoundationStage label="Cursors by part" minHeight="min-h-55">
        <div className="group/cursors flex flex-wrap items-start justify-center gap-x-11 gap-y-6 @max-[36.5rem]:grid @max-[36.5rem]:grid-cols-[repeat(2,auto)] @max-[36.5rem]:justify-items-center @max-[17rem]:gap-x-6">
          <div className="flex flex-col items-center gap-3">
            <div className="relative flex h-13 w-24 items-center justify-center">
              <Button variant="secondary" size="base">Save</Button>
              <ArrowCursor />
            </div>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              controls
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="relative flex h-13 w-32 items-center justify-center">
              <Link
                href="/docs/foundations/cursor"
                className="text-text-main-strong no-underline"
              >
                <span className="border-b border-stroke-main-strong pb-[0.1667em]">
                  Read the docs
                </span>
              </Link>
              <HandCursor />
            </div>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              links
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="relative flex h-13 w-24 items-center justify-center">
              <Button variant="secondary" size="base" disabled>
                Save
              </Button>
              <NotAllowedCursor />
            </div>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              disabled
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="relative flex h-13 w-32.5 items-center justify-center">
              <Input
                aria-label="Site name"
                defaultValue="acme"
                className="h-8 w-30 cursor-text rounded-6 border-0 bg-surface-main-surface-1 px-2 py-1.5 text-14-regular text-text-main-strong shadow-weak"
              />
              <TextCursor />
            </div>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              fields
            </span>
          </div>
        </div>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["cursor-interactive", "Buttons, tabs, switches, checkboxes, and menu items"],
          ["cursor-pointer", "Links only, including a Button or menu item rendered as a link"],
          ["cursor-not-allowed", "Disabled and loading parts"],
          ["cursor-text", "Text fields and their addons"],
          ["cursor-scrub", "The drag area of a number input"],
        ]}
      />

      <Heading as="h2" id="web-pointers">Web pointers</Heading>
      <Prose>
        Prefer the hand on every control? Set one variable. Disabled parts and
        links keep their cursors.
      </Prose>
      <ProseCodeBlock code={cursorCode} language="css" title="globals.css" />
    </FoundationContent>
  )
}
