"use client"

import {
  ArrowRight,
  ChevronRight,
  CircleHelp,
  Folder,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
} from "lucide-react"
import { Alert, AlertTitle } from "@minthe/ui/alert"
import { Button } from "@minthe/ui/button"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  InlineCode,
  Prose,
  ProseCodeBlock,
  TextTable,
} from "@/components/foundations/foundation-primitives"

const iconCode = `<Button aria-label="Settings" variant="ghost" size="base" shape="square">
  <Settings />
</Button>`

const setIcons = [
  Search,
  Settings,
  Folder,
  Trash2,
  Pencil,
  ArrowRight,
  ChevronRight,
  CircleHelp,
]

export function IconsFoundation() {
  return (
    <FoundationContent>
      <FoundationStage
        label="Icons in a button and an icon-only button"
        minHeight="min-h-50"
      >
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="base" className="cursor-interactive">
            <Plus aria-hidden="true" />
            New page
          </Button>
          <Button
            aria-label="Settings"
            variant="ghost"
            size="base"
            shape="square"
            className="cursor-interactive"
          >
            <Settings aria-hidden="true" />
          </Button>
        </div>
      </FoundationStage>

      <Heading as="h2" id="the-set">The set</Heading>
      <Prose>
        Minthe does not export an icon set. Components accept any{" "}
        <InlineCode>currentColor</InlineCode> SVG, and these docs use{" "}
        <InlineCode>lucide-react</InlineCode>. Stay on one set so stroke weights
        match within a row.
      </Prose>
      <FoundationStage label="Icons in a row" minHeight="min-h-40">
        <div className="flex flex-wrap items-center justify-center gap-5">
          {setIcons.map((Icon, index) => (
            <Icon
              key={index}
              aria-hidden="true"
              className="size-5 text-icon-main-base"
            />
          ))}
        </div>
      </FoundationStage>
      <TextTable
        head={["Name", "Use"]}
        rows={[
          ["lucide-react", "The icon set used by the docs and examples"],
          ["inline SVG", "Any currentColor SVG, sized and colored by its slot"],
        ]}
      />

      <Heading as="h2" id="slots">Slots</Heading>
      <Prose>
        Components size and color the icons you pass. Inside a slot, add no
        classes.
      </Prose>
      <FoundationStage
        label="Icon sizes in a button, a field, and an alert"
        minHeight="min-h-50"
      >
        <div className="flex flex-wrap items-center justify-center gap-8">
          <div className="flex flex-col items-center gap-3">
            <Button variant="secondary" size="base" className="cursor-interactive">
              <Pencil aria-hidden="true" />
              Edit
            </Button>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              16 in a button
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <span className="flex h-8 w-40 items-center gap-1.5 rounded-6 bg-surface-main-surface-2 px-2.5 text-14-regular text-text-main-weak shadow-weak">
              <Search aria-hidden="true" className="size-4 shrink-0 text-icon-main-weak" />
              Search
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              16 in a field
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-60">
              <Alert variant="info" className="border-0 px-3 py-2.5">
                <CircleHelp />
                <AlertTitle className="text-15-bold">Draft saved</AlertTitle>
              </Alert>
            </div>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              16 in an alert
            </span>
          </div>
        </div>
      </FoundationStage>
      <TextTable
        head={["Prop", "Use"]}
        rows={[
          ["Button children, SegmentedControl.Item children", "16px, sized by the host slot"],
          ["Badge children", "12px, sized by the badge"],
          ["Menu, Select, Combobox rows", "16px, with an 8px gap to the label"],
          ["Alert first SVG child", "16px, sized by the alert"],
        ]}
      />

      <Heading as="h2" id="color">Color</Heading>
      <Prose>
        Outside a slot, size the icon with <InlineCode>size-4</InlineCode> and
        color it with an icon token.
      </Prose>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["text-icon-main-base", "Icons that carry meaning"],
          ["text-icon-main-weak", "Quiet icons next to a label"],
          ["text-icon-main-weaker", "Decorative only"],
        ]}
      />

      <Heading as="h2" id="meaning">Meaning</Heading>
      <Prose>
        Lucide icons render <InlineCode>aria-hidden=&quot;true&quot;</InlineCode>{" "}
        by default. Name the control, not the icon.
      </Prose>
      <ProseCodeBlock code={iconCode} language="tsx" title="toolbar.tsx" />
      <TextTable
        head={["Name", "Use"]}
        rows={[
          ["aria-label", "Required on an icon-only button and checked by the minthe/icon-button-needs-label rule"],
          ["rtl:rotate-180", "Arrows and chevrons on right-to-left (RTL) pages"],
        ]}
      />
      <Prose>
        For keyboard glyphs use <InlineCode>Kbd</InlineCode>, not arrow or
        command icons placed inline. A standalone meaningful icon takes{" "}
        <InlineCode>aria-hidden=&quot;false&quot;</InlineCode> and{" "}
        <InlineCode>role=&quot;img&quot;</InlineCode> with a label.
      </Prose>
    </FoundationContent>
  )
}
