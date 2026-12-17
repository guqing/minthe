"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import { Checkbox } from "@minthe/ui/checkbox"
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
import { agentLintRules, eslintFlatConfig } from "@/content/reference-content"

const lintConfigCode = eslintFlatConfig

export function AccessibilityFoundation() {
  const [showHitArea, setShowHitArea] = useState(true)
  const [pressed, setPressed] = useState(false)

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Hit area preview" className="min-h-[180px]">
          <div className="flex w-full max-w-md flex-col items-center gap-5">
            <label className="flex items-center gap-3 text-body text-foreground">
              <span className="relative inline-flex size-6 items-center justify-center">
                <Checkbox defaultChecked aria-label="Keep old links" />
                {showHitArea ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-md border border-dashed border-stroke-strong"
                  />
                ) : null}
              </span>
              Keep old links
            </label>
            <SegmentedControl
              value={[showHitArea ? "shown" : "hidden"]}
              onValueChange={(values) => {
                if (values[0]) setShowHitArea(values[0] === "shown")
              }}
              aria-label="Hit area"
            >
              <SegmentedControlItem value="hidden">hidden</SegmentedControlItem>
              <SegmentedControlItem value="shown">shown</SegmentedControlItem>
            </SegmentedControl>
            <span className="text-meta-sm text-weak">
              Small controls pad their hit area to at least 24px.
            </span>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="built-in" title="Built in">
        <Prose>
          Interactive components are built on Base UI, so keyboard, focus, and
          screen reader behavior come with them. Minthe adds the visual side.
        </Prose>
        <ProseTable
          head={["Name", "What it does"]}
          rows={[
            ["4.5:1 / 3:1", "Contrast targets for text, and for icons and rings, in both themes. createTheme solves a brand theme to meet them."],
            ["24px", "The smallest target size. A hit area pads parts that draw smaller."],
            ["rem", "Text and spacing scale with the browser font size."],
            ["320×256", "In a window this small, dialogs and popups scroll inside, so their actions stay on screen."],
            ["forced-colors:", "High contrast mode gets borders and outlines where shadows and fills disappear."],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="tests" title="Tests">
        <Prose>
          Every component example is checked with axe against WCAG 2.0 A through
          2.2 AA, plus axe&apos;s best practices, in light and dark mode. A
          violation fails the check. The docs smoke suite repeats the scan on
          component pages.
        </Prose>
        <ProseTable
          head={["Name", "What it does"]}
          rows={[
            ["wcag2a / wcag2aa", "The axe rule tags run by the Playwright checks"],
            ["serious / critical", "Violation impact levels that fail a test"],
            ["docs-smoke / parity", "The Playwright projects that scan docs pages and parity routes"],
            ["vitest", "Component interaction tests for keyboard, focus, and state"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="lint" title="Lint">
        <Prose>
          The <InlineCode>@minthe/eslint-plugin</InlineCode> preset catches
          mistakes a screen reader or a keyboard user would hit.
        </Prose>
        <ProseCodeBlock
          code={lintConfigCode}
          language="ts"
          title="eslint.config.mjs"
        />
        <ProseTable
          head={["Rule", "What it catches"]}
          rows={agentLintRules.map((rule) => [rule.name, rule.catches])}
        />
      </FoundationSection>

      <FoundationSection id="patterns" title="Patterns">
        <Prose>You still add these yourself.</Prose>
        <ProseTable
          head={["Name", "Use"]}
          rows={[
            ["aria-pressed", "Toggles, with a label that does not change with the state"],
            ["aria-busy", "Your own loading parts, with a polite live region. Button and Alert.Action announce their own loading."],
            ["aria-label", "Tooltip text on the trigger, since screen readers and touch never show a default tooltip"],
            ["aria-keyshortcuts", "Shortcuts, since the key hints are decorative"],
          ]}
        />
        <PreviewStage label="aria-pressed toggle" className="min-h-[140px]">
          <div className="flex flex-col items-center gap-3">
            <Button
              variant={pressed ? "primary" : "secondary"}
              size="base"
              aria-pressed={pressed}
              onClick={() => setPressed((value) => !value)}
            >
              Show archived pages
            </Button>
            <span className="font-mono text-meta-sm text-weak">
              aria-pressed={String(pressed)}
            </span>
          </div>
        </PreviewStage>
      </FoundationSection>
    </>
  )
}
