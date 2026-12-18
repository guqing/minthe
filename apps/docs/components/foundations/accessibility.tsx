"use client"

import { useState, type ReactNode } from "react"
import { Checkbox } from "@minthe/ui/checkbox"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  InlineCode,
  Prose,
  ProseCodeBlock,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const hitAreaOptions = [
  { value: "hidden", label: "hidden" },
  { value: "shown", label: "shown" },
] as const

const lintRows: [string, ReactNode][] = [
  ["minthe/no-restyle", "A visual class the part does not accept (the message names the classes it does accept)"],
  ["minthe/icon-button-needs-label", "An icon-only Button without aria-label or aria-labelledby"],
  ["minthe/no-onclick-navigation", "A Button whose onClick only navigates, which should render as a link"],
  ["minthe/no-loading-and-disabled", <><InlineCode>loading</InlineCode> and <InlineCode>disabled</InlineCode> on the same Button, or fed by the same flag</>],
  ["minthe/no-list-child-spacing", "A margin on a child of a Menu, Context menu, Select, or Combobox row or trigger, which breaks the columns"],
]

const lintConfig = `import minthe from "@minthe/eslint-plugin"

export default [
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { minthe },
    rules: {
      "minthe/no-restyle": "error",
      "minthe/icon-button-needs-label": "error",
      "minthe/no-onclick-navigation": "error",
      "minthe/no-loading-and-disabled": "error",
      "minthe/no-list-child-spacing": "error",
    },
  },
]`

export function AccessibilityFoundation() {
  const [hitArea, setHitArea] =
    useState<(typeof hitAreaOptions)[number]["value"]>("shown")

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Accessibility playground preview"
        minHeight="min-h-50"
        controls={[
          {
            type: "segmented",
            label: "hit area",
            value: hitArea,
            options: hitAreaOptions.map((option) => ({
              label: option.label,
              value: option.value,
            })),
            onChange: (value) =>
              setHitArea(value as (typeof hitAreaOptions)[number]["value"]),
          },
        ]}
      >
        <div className="flex items-center gap-2">
          <span className="relative flex">
            <Checkbox
              defaultChecked
              aria-label="Keep old links"
              className="size-3.75 rounded-check border-0 bg-surface-main-surface-1 shadow-weak data-checked:bg-surface-brand-base data-checked:shadow-weak-brand"
            />
            {hitArea === "shown" ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.25 rounded-4 outline-1 outline-brand-a8 outline-dashed"
              />
            ) : null}
          </span>
          <span className="text-14-regular text-text-main-strong">
            Keep old links
          </span>
        </div>
      </FoundationPlayground>

      <Heading as="h2" id="built-in">Built in</Heading>
      <Prose>
        Interactive components are built on Base UI, so keyboard, focus, and
        screen reader behavior come with them. Minthe adds the visual side.
      </Prose>
      <TextTable
        head={["Name", "What it does"]}
        rows={[
          ["4.5:1 / 3:1", <>Contrast targets for text, and for icons and rings. <InlineCode>createTheme</InlineCode> solves the brand foreground and the focus ring to meet them.</>],
          ["24px", "The smallest target size. A hit area pads parts that draw smaller."],
          ["rem", "Text and spacing scale with the browser font size."],
          ["320×256", "In a window this small, dialogs and popups scroll inside, so their actions stay on screen."],
          ["forced-colors:", "High contrast mode gets borders and outlines where shadows and fills disappear."],
        ]}
      />

      <Heading as="h2" id="tests">Tests</Heading>
      <Prose>
        The Playwright suite runs axe with the WCAG 2.0 A and AA rule tags. It
        scans the parity routes in light mode, the editor in dark mode, and the
        Button and Select docs pages. Only serious and critical violations fail
        a test. The component tests cover keyboard, focus, and state in Vitest.
      </Prose>
      <TextTable
        head={["Name", "What it does"]}
        rows={[
          ["wcag2a / wcag2aa", "The axe rule tags the Playwright checks run"],
          ["serious / critical", "Violation impact levels that fail a test"],
          ["parity / docs-smoke", "The Playwright specs that scan the parity routes and the two docs pages"],
          ["vitest", "Component interaction tests for keyboard, focus, and state"],
        ]}
      />

      <Heading as="h2" id="lint">Lint</Heading>
      <Prose>
        The <InlineCode>@minthe/eslint-plugin</InlineCode> rules catch mistakes
        a screen reader or a keyboard user would hit.
      </Prose>
      <ProseCodeBlock code={lintConfig} language="ts" title="eslint.config.mjs" />
      <TextTable
        head={["Rule", "What it catches"]}
        rows={lintRows}
      />

      <Heading as="h2" id="patterns">Patterns</Heading>
      <Prose>You still add these yourself.</Prose>
      <TextTable
        head={["Name", "Use"]}
        rows={[
          ["aria-pressed", "Toggles, with a label that does not change with the state"],
          ["aria-busy", <>Your own loading parts, with a polite live region. Button and <InlineCode>Alert.Action</InlineCode> announce their own loading.</>],
          ["aria-label", "Tooltip text on the trigger, since screen readers and touch never show a default tooltip"],
          ["aria-keyshortcuts", "Shortcuts, since the key hints are decorative"],
        ]}
      />
    </FoundationContent>
  )
}
