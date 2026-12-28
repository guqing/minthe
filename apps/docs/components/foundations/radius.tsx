"use client"

import { useState, type CSSProperties } from "react"
import { Badge } from "@minthe-ui/ui/badge"
import { Button } from "@minthe-ui/ui/button"
import { Checkbox } from "@minthe-ui/ui/checkbox"
import { Input } from "@minthe-ui/ui/input"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  InlineCode,
  NumericTable,
  Prose,
  ProseCodeBlock,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const radiusOptions = ["0", "4", "6", "10", "16"] as const

const radiusCode = `<html style={{ "--mint-border-radius": "8px" }}>
  <section data-minthe-radius style={{ "--mint-border-radius": "0px" }}>`

export function RadiusFoundation() {
  const [radius, setRadius] = useState("6")

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Radius playground preview"
        minHeight="min-h-65"
        controls={[
          {
            type: "select",
            label: "--mint-border-radius",
            value: radius,
            options: radiusOptions.map((value) => ({ label: value, value })),
            onChange: setRadius,
          },
        ]}
      >
        <div
          data-minthe-radius
          className="flex w-85 max-w-full flex-col gap-3.5 rounded-box-8 bg-surface-main-surface-1 p-4 shadow-weak"
          style={
            { "--mint-border-radius": `${radius}px` } as CSSProperties
          }
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-15-bold text-text-main-strong">Rename project</p>
            <Badge
              variant="secondary"
              className="h-auto rounded-4 border-0 bg-surface-special-gray px-1.5 py-1 text-13-bold text-text-special-gray shadow-none"
            >
              Pro
            </Badge>
          </div>
          <Input.Root>
            <Input.Group surface={2}>
              <Input.Control
                aria-label="Project name"
                defaultValue="acme-docs"
                name="project"
              />
            </Input.Group>
          </Input.Root>
          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-13-bold text-text-main-strong">
              <Checkbox
                defaultChecked
                aria-label="Keep old links"
                className="size-3.75 rounded-check border-0 bg-surface-main-surface-2 shadow-weak data-checked:bg-surface-brand-base data-checked:shadow-weak-brand"
              />
              Keep old links
            </label>
            <Button
              variant="primary"
              size="small"
              className="h-7 rounded-6 px-2 py-1"
            >
              Save
            </Button>
          </div>
        </div>
      </FoundationPlayground>

      <Heading as="h2" id="scale">Scale</Heading>
      <Prose>
        Every radius comes from one input,{" "}
        <InlineCode>--mint-border-radius</InlineCode>, which takes values from 0
        to 100px and defaults to 6px. With the default, each class is the pixel
        value in its name. Pick the class by role, not by the pixels you want
        today: the same <InlineCode>rounded-6</InlineCode> is square in a
        square theme and a pill in a round one.
      </Prose>
      <FoundationStage label="Radius scale" minHeight="min-h-50">
        <ul className="flex flex-wrap justify-center gap-5">
          {[
            { step: "1", radius: "rounded-1" },
            { step: "2", radius: "rounded-2" },
            { step: "3", radius: "rounded-3" },
            { step: "4", radius: "rounded-4" },
            { step: "6", radius: "rounded-6" },
            { step: "8", radius: "rounded-8" },
            { step: "10", radius: "rounded-10" },
          ].map((item) => (
            <li key={item.step} className="flex w-16 flex-col items-center gap-2.5">
              <span
                className={`size-14 bg-surface-main-surface-2 shadow-weak ${item.radius}`}
              />
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                {item.step}
              </span>
            </li>
          ))}
        </ul>
      </FoundationStage>
      <TextTable
        caption="Controls and small parts"
        head={["Class", "Use"]}
        rows={[
          ["rounded-6", "Buttons, fields, selects, and segmented controls"],
          ["rounded-4", "Badges, segments, tree rows, and other parts up to 24px tall"],
          ["rounded-2 rounded-3", "Small parts in menus, avatars, and switches"],
          ["rounded-check", "Checkboxes, never past 5px, so a box never reads as a radio"],
          ["rounded-kbd", "Keyboard keys, sized with their font"],
        ]}
      />

      <Heading as="h2" id="boxes">Boxes</Heading>
      <Prose>
        Larger surfaces use box radii. They follow the same input but stop
        growing, so a big card never turns into a pill. Anything taller than
        about 40px, or with a height that can grow, takes a box class.
      </Prose>
      <FoundationStage label="Box radii" minHeight="min-h-60">
        <ul className="flex flex-wrap items-end justify-center gap-5">
          {[
            { name: "box-4", size: "size-14", width: "w-16", radius: "rounded-box-4" },
            { name: "box-6", size: "size-18", width: "w-20", radius: "rounded-box-6" },
            { name: "box-8", size: "size-22", width: "w-24", radius: "rounded-box-8" },
            { name: "box-10", size: "size-26", width: "w-28", radius: "rounded-box-10" },
          ].map((box) => (
            <li
              key={box.name}
              className={`flex flex-col items-center gap-2.5 ${box.width}`}
            >
              <span
                className={`bg-surface-main-surface-2 shadow-weak ${box.size} ${box.radius}`}
              />
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                {box.name}
              </span>
            </li>
          ))}
        </ul>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["rounded-box-4", "Skeletons, tabs, and accordion parts, up to 14px"],
          ["rounded-box-6", "Popovers, menus, tooltips, alerts, and textareas, up to 16px"],
          ["rounded-box-8", "Dialogs, cards, toasts, and code blocks, up to 24px"],
          ["rounded-box-10", "Drawers, tables, frames, and media, up to 28px"],
        ]}
      />

      <Heading as="h2" id="how-it-scales">How it scales</Heading>
      <Prose>
        Above 6px every radius moves by the same amount as the input. Below 6px
        they shrink together, so 0 makes everything square.
      </Prose>
      <NumericTable
        head={["Input", "0px", "4px", "6px", "12px", "24px"]}
        rows={[
          ["rounded-1", "0", "0.7", "1", "7", "19"],
          ["rounded-2", "0", "1.3", "2", "8", "20"],
          ["rounded-3", "0", "2", "3", "9", "21"],
          ["rounded-4", "0", "2.7", "4", "10", "22"],
          ["rounded-6", "0", "4", "6", "12", "24"],
          ["rounded-8", "0", "5.3", "8", "14", "26"],
          ["rounded-10", "0", "6.7", "10", "16", "28"],
          ["rounded-box-4", "0", "2.7", "4", "10", "14"],
          ["rounded-box-6", "0", "4", "6", "12", "16"],
          ["rounded-box-8", "0", "5.3", "8", "14", "24"],
          ["rounded-box-10", "0", "6.7", "10", "16", "28"],
          ["rounded-check", "0", "2", "3", "5", "5"],
        ]}
      />

      <Heading as="h2" id="nesting">Nesting</Heading>
      <Prose>
        A box inside a box takes a smaller radius, so the corners stay parallel.
        Read the parent&apos;s radius from its{" "}
        <InlineCode>--corner-*</InlineCode> variable and subtract the inset.
      </Prose>
      <FoundationStage label="Nested radii" minHeight="min-h-55">
        <ul className="flex w-75 max-w-full flex-col rounded-box-8 bg-surface-main-surface-2 p-1 shadow-weak">
          <li className="flex h-8 items-center rounded-(--corner-box-8-inset-item) px-2 text-14-regular text-text-main-base">
            Open project
          </li>
          <li className="flex h-8 items-center rounded-(--corner-box-8-inset-item) bg-surface-hover-base-strong px-2 text-14-bold text-text-main-strong">
            Rename project
          </li>
          <li className="flex h-8 items-center rounded-(--corner-box-8-inset-item) px-2 text-14-regular text-text-main-base">
            Copy link
          </li>
        </ul>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["rounded-(--corner-box-8-inset)", <>A panel inside a <InlineCode>rounded-box-8 p-1</InlineCode> shell, 6px at the default</>],
          ["rounded-(--corner-box-8-inset-item)", "Rows inside that panel, 4px at the default"],
          ["rounded-[calc(var(--corner-box-8)-4px)]", "Any other child inset by 4px, the one arbitrary radius allowed"],
        ]}
      />

      <Heading as="h2" id="change-it">Change it</Heading>
      <Prose>
        Set the input once on the root. To scope it to part of a page, put the
        variable and <InlineCode>data-minthe-radius</InlineCode> on the same
        element.
      </Prose>
      <ProseCodeBlock code={radiusCode} language="tsx" title="layout.tsx" />
      <TextTable
        head={["Name", "Use"]}
        rows={[
          ["data-minthe-radius", "Without it, a wrapper ignores the variable"],
          ["Portal", <>Popups render on <InlineCode>&lt;body&gt;</InlineCode>, so they keep the root radius unless their portal container sits inside the scoped element</>],
        ]}
      />
    </FoundationContent>
  )
}
