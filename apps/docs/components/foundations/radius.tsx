"use client"

import { useState } from "react"
import { cn } from "@minthe/ui/cn"
import {
  FoundationSection,
  InlineCode,
  PreviewStage,
  Prose,
  ProseCodeBlock,
  ProseTable,
} from "@/components/foundations/foundation-primitives"

const scaleTiles = [
  { className: "rounded-sm", value: "4px", use: "Badges, segments, tree rows, and small parts" },
  { className: "rounded-md", value: "6px", use: "Buttons, fields, selects, and controls" },
]

const boxTiles = [
  { className: "rounded-lg", value: "8px", use: "Cards, popovers, menus, alerts, and code blocks" },
  { className: "rounded-xl", value: "10px", use: "Dialogs, drawers, tables, frames, and media" },
]

function scaled(radius: number, input: number) {
  return input >= 6 ? radius + (input - 6) : (radius * input) / 6
}

const scaleRows = [
  ["rounded-sm", "4px", "Badges, segments, tree rows, and other parts up to 24px tall"],
  ["rounded-md", "6px", "Buttons, fields, selects, checkboxes, and segmented controls"],
  ["rounded-lg", "8px", "Cards, popovers, menus, alerts, and code blocks"],
  ["rounded-xl", "10px", "Dialogs, drawers, tables, frames, and media"],
]

const radiusThemeCode = `@theme inline {
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 10px;
}`

export function RadiusFoundation() {
  const [radius, setRadius] = useState(6)

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Radius preview" className="min-h-[220px]">
          <div className="flex w-full max-w-sm flex-col items-center gap-4">
            <div
              className="flex w-full flex-col gap-3 border border-border bg-card p-4 shadow-weak"
              style={{ borderRadius: scaled(10, radius) }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-label text-foreground">Rename project</span>
                <span
                  className="inline-flex h-5 items-center bg-muted px-1.5 text-meta text-muted-foreground"
                  style={{ borderRadius: scaled(4, radius) }}
                >
                  Pro
                </span>
              </div>
              <div
                className="flex h-8 items-center border border-border bg-surface-raised px-2.5 text-body text-foreground shadow-weak"
                style={{ borderRadius: scaled(6, radius) }}
              >
                acme-docs
              </div>
              <div className="flex items-center gap-2 text-body text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="flex size-4 items-center justify-center border border-border bg-surface-raised"
                  style={{ borderRadius: scaled(3, radius) }}
                />
                Keep old links
              </div>
              <div className="flex justify-end gap-2">
                <span
                  className="inline-flex h-8 items-center bg-secondary px-2.5 text-label text-foreground shadow-weak"
                  style={{ borderRadius: scaled(6, radius) }}
                >
                  Cancel
                </span>
                <span
                  className="inline-flex h-8 items-center bg-primary px-2.5 text-label text-primary-foreground shadow-weak"
                  style={{ borderRadius: scaled(6, radius) }}
                >
                  Save
                </span>
              </div>
            </div>
            <label className="flex items-center gap-3 text-meta-sm text-muted-foreground">
              <span>radius</span>
              <input
                type="range"
                min={0}
                max={24}
                step={1}
                value={radius}
                onChange={(event) => setRadius(Number(event.target.value))}
                aria-label="Preview radius"
                className="accent-brand"
              />
              <span className="w-10 font-mono text-code-sm text-foreground">
                {radius}px
              </span>
            </label>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="scale" title="Scale">
        <Prose>
          Mentha derives its radii from one input, which defaults to 6px. Minthe
          exposes the resulting control steps as semantic classes. Pick the
          class by role, not by the pixels you want today.
        </Prose>
        <PreviewStage label="Small radius scale" className="min-h-[180px]">
          <div className="flex flex-wrap items-end justify-center gap-8">
            {scaleTiles.map((tile) => (
              <div key={tile.className} className="flex flex-col items-center gap-2 text-center">
                <div className={cn("size-24 border border-border bg-card shadow-weak", tile.className)} />
                <code className="font-mono text-code-sm text-foreground">
                  {tile.className}
                </code>
                <span className="max-w-36 text-meta-sm text-weak">{tile.value}</span>
              </div>
            ))}
          </div>
        </PreviewStage>
        <Prose>Controls and small parts</Prose>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["rounded-sm", "Badges, segments, tree rows, and other parts up to 24px tall"],
            ["rounded-md", "Buttons, fields, selects, and segmented controls"],
            ["rounded-full", "Switches, avatars, and pills"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="boxes" title="Boxes">
        <Prose>
          Larger surfaces use box radii. They follow the same input but stop
          growing, so a big card never turns into a pill. Anything taller than
          about 40px, or with a height that can grow, takes a box class.
        </Prose>
        <PreviewStage label="Box radius scale" className="min-h-[180px]">
          <div className="flex flex-wrap items-end justify-center gap-8">
            {boxTiles.map((tile) => (
              <div key={tile.className} className="flex flex-col items-center gap-2 text-center">
                <div className={cn("size-28 border border-border bg-card shadow-weak", tile.className)} />
                <code className="font-mono text-code-sm text-foreground">
                  {tile.className}
                </code>
                <span className="max-w-40 text-meta-sm text-weak">{tile.value}</span>
              </div>
            ))}
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["rounded-lg", "Popovers, menus, alerts, cards, and code blocks"],
            ["rounded-xl", "Dialogs, drawers, tables, frames, and media"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="how-it-scales" title="How it scales">
        <Prose>
          The default input is 6px. Above 6px every radius moves by the same
          amount; below 6px they shrink together, so a 0px theme makes everything
          square. The four Minthe tokens are:
        </Prose>
        <ProseTable
          head={["Class", "Default value", "Use"]}
          rows={scaleRows}
        />
        <Prose>
          The preview at the top of this page shows the same rule: the sample
          controls are drawn with{" "}
          <InlineCode>scaled(radius, input)</InlineCode>.
        </Prose>
      </FoundationSection>

      <FoundationSection id="nesting" title="Nesting">
        <Prose>
          A box inside a box takes a smaller radius, so the corners stay
          parallel. A panel inside a <InlineCode>rounded-xl p-1</InlineCode>{" "}
          shell uses <InlineCode>rounded-lg</InlineCode>; rows inside that panel
          use <InlineCode>rounded-md</InlineCode>.
        </Prose>
        <PreviewStage label="Nested radii" className="min-h-[200px]">
          <div className="flex w-full max-w-xs flex-col gap-1 rounded-xl bg-muted p-1">
            <div className="flex flex-col gap-0.5 rounded-lg bg-card p-1 shadow-weak">
              {["Open project", "Rename project", "Copy link"].map((item, index) => (
                <div
                  key={item}
                  className={cn(
                    "flex h-8 items-center rounded-md px-2 text-body",
                    index === 1
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["rounded-lg", "A panel inside a rounded-xl p-1 shell"],
            ["rounded-md", "Rows inside that panel"],
            ["rounded-sm", "Badges and inline chips inside a row"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="change-it" title="Change it">
        <Prose>
          Change the radius tokens once in your theme, not on individual
          components. Keep the four roles aligned when you override them.
        </Prose>
        <ProseCodeBlock
          code={radiusThemeCode}
          language="css"
          title="theme.css"
        />
        <Prose>
          <InlineCode>className</InlineCode> on a Minthe component still only
          accepts layout classes. If one part needs a different shape, ask for a
          prop or variant rather than overriding its radius.
        </Prose>
      </FoundationSection>
    </>
  )
}
