"use client"

import { useState } from "react"
import { cn } from "@minthe/ui/cn"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"
import { installFontCode } from "@/content/get-started-content"
import {
  FoundationSection,
  InlineCode,
  PreviewStage,
  Prose,
  ProseCodeBlock,
  ProseTable,
  SubHeading,
} from "@/components/foundations/foundation-primitives"

const typeSpecimens = [
  { className: "text-title", sample: "Page title", size: "32 / 44", weight: "600", menthe: "text-h1" },
  { className: "text-heading", sample: "Section heading", size: "24 / 32", weight: "600", menthe: "text-h2" },
  { className: "text-subheading", sample: "Group heading", size: "18 / 28", weight: "600", menthe: "text-h3" },
  { className: "text-heading-sm", sample: "Small heading", size: "16 / 24", weight: "600", menthe: "text-h4" },
  { className: "text-body-lg-strong", sample: "Strong body copy", size: "15 / 24", weight: "500", menthe: "text-15-bold" },
  { className: "text-body-lg", sample: "Docs and dialog body copy", size: "15 / 24", weight: "400", menthe: "text-15-regular" },
  { className: "text-label", sample: "Buttons, tabs, and table cells", size: "14 / 20", weight: "500", menthe: "text-14-bold" },
  { className: "text-body", sample: "Default app text", size: "14 / 20", weight: "400", menthe: "text-14-regular" },
  { className: "text-meta", sample: "Field labels, badges, and group labels", size: "13 / 20", weight: "500", menthe: "text-13-bold" },
  { className: "text-meta-sm", sample: "Hints, captions, and meta", size: "13 / 20", weight: "400", menthe: "text-13-regular" },
  { className: "text-code", sample: "const css = themeToCss(theme)", size: "14 / 20", weight: "500 mono", menthe: "text-14-mono", mono: true },
  { className: "text-code-sm", sample: "bg-background", size: "13 / 20", weight: "500 mono", menthe: "text-13-mono", mono: true },
]

function sampleClass(style: string, weight: string, font: string) {
  if (font === "mono") {
    return style === "13" ? "text-code-sm font-mono" : "text-code font-mono"
  }
  if (style === "15") {
    return weight === "bold" ? "text-body-lg-strong" : "text-body-lg"
  }
  if (style === "14") {
    return weight === "bold" ? "text-label" : "text-body"
  }
  return weight === "bold" ? "text-meta" : "text-meta-sm"
}

export function TypographyFoundation() {
  const [style, setStyle] = useState("15")
  const [weight, setWeight] = useState("regular")
  const [font, setFont] = useState("sans")

  const activeClass = sampleClass(style, weight, font)

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Typography playground" className="min-h-[150px]">
          <p className={cn(activeClass, "text-foreground")}>
            Deploy previews for every pull request
          </p>
        </PreviewStage>
        <div className="flex flex-col overflow-hidden rounded-md bg-card shadow-weak">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-3 px-4 py-1.5">
            <span className="text-label text-foreground">style</span>
            <SegmentedControl
              value={[style]}
              onValueChange={(values) => {
                if (values[0]) setStyle(values[0])
              }}
              aria-label="Type size"
            >
              <SegmentedControlItem value="15">15</SegmentedControlItem>
              <SegmentedControlItem value="14">14</SegmentedControlItem>
              <SegmentedControlItem value="13">13</SegmentedControlItem>
            </SegmentedControl>
          </div>
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-1.5">
            <span className="text-label text-foreground">weight</span>
            <SegmentedControl
              value={[weight]}
              onValueChange={(values) => {
                if (values[0]) setWeight(values[0])
              }}
              aria-label="Type weight"
            >
              <SegmentedControlItem value="regular">regular</SegmentedControlItem>
              <SegmentedControlItem value="bold">bold</SegmentedControlItem>
            </SegmentedControl>
          </div>
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-1.5">
            <span className="text-label text-foreground">font</span>
            <SegmentedControl
              value={[font]}
              onValueChange={(values) => {
                if (values[0]) setFont(values[0])
              }}
              aria-label="Type family"
            >
              <SegmentedControlItem value="sans">sans</SegmentedControlItem>
              <SegmentedControlItem value="mono">mono</SegmentedControlItem>
            </SegmentedControl>
          </div>
        </div>
      </FoundationSection>

      <FoundationSection id="scale" title="Scale">
        <Prose>
          The scale has 12 classes. Sizes and line heights are in rem, so text
          follows the browser font size. The numbers below are pixels at the
          default 16px root.
        </Prose>
        <PreviewStage label="Type scale" className="items-stretch">
          <div className="flex w-full flex-col">
            {typeSpecimens.map((specimen) => (
              <div
                key={specimen.className}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-3 first:border-t-0 first:pt-0 last:pb-0"
              >
                <span
                  className={cn(
                    specimen.className,
                    specimen.mono && "font-mono",
                    "text-foreground"
                  )}
                >
                  {specimen.sample}
                </span>
                <span className="flex shrink-0 items-baseline gap-3">
                  <code className="font-mono text-code-sm text-foreground">
                    {specimen.className}
                  </code>
                  <span className="text-meta-sm text-weak">
                    {specimen.size} · {specimen.weight}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </PreviewStage>
        <SubHeading id="headings">Headings</SubHeading>
        <ProseTable
          head={["Class", "Use", "Size/line, weight"]}
          rows={typeSpecimens.slice(0, 4).map((item) => [
            item.className,
            item.menthe,
            `${item.size} ${item.weight}`,
          ])}
        />
        <SubHeading id="body-and-interface">Body and interface</SubHeading>
        <ProseTable
          head={["Class", "Use", "Size/line, weight"]}
          rows={typeSpecimens.slice(4, 10).map((item) => [
            item.className,
            item.menthe,
            `${item.size} ${item.weight}`,
          ])}
        />
        <SubHeading id="code">Code</SubHeading>
        <ProseTable
          head={["Class", "Mentha class", "Size/line, weight"]}
          rows={typeSpecimens.slice(10).map((item) => [
            item.className,
            item.menthe,
            `${item.size} ${item.weight}`,
          ])}
        />
      </FoundationSection>

      <FoundationSection id="fonts" title="Fonts">
        <Prose>
          Inter sets all text except code, which uses Paper Mono. Minthe ships
          no font files of its own, so the theme imports them from{" "}
          <InlineCode>@fontsource-variable</InlineCode> and sets two variables.
        </Prose>
        <PreviewStage label="Font families">
          <div className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <span className="font-sans text-title text-foreground">Aa</span>
              <span className="text-label text-foreground">Inter Variable</span>
              <span className="text-meta-sm text-weak">100 to 900</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-title text-foreground">Aa</span>
              <span className="text-label text-foreground">Paper Mono</span>
              <span className="text-meta-sm text-weak">100 to 800</span>
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Variable", "Use"]}
          rows={[
            ["--font-inter", "The sans face, behind font-sans"],
            ["--font-paper-mono", "The mono face, behind font-mono"],
          ]}
        />
        <SubHeading id="load-them">Load them</SubHeading>
        <Prose>
          With <InlineCode>next/font</InlineCode>, set both variables on{" "}
          <InlineCode>&lt;html&gt;</InlineCode>. Or import{" "}
          <InlineCode>@minthe/theme/index.css</InlineCode>, which already loads
          both font packages.
        </Prose>
        <ProseCodeBlock code={installFontCode} language="tsx" title="layout.tsx" />
      </FoundationSection>

      <FoundationSection id="weights" title="Weights">
        <Prose>
          Bold is 500 on purpose, and only headings go to 600. Each class
          already sets its weight, so never stack{" "}
          <InlineCode>font-medium</InlineCode> or{" "}
          <InlineCode>font-semibold</InlineCode> on top.
        </Prose>
        <PreviewStage label="Weights" className="min-h-[140px]">
          <div className="flex flex-wrap items-baseline justify-center gap-8">
            <span className="text-body-lg text-foreground">
              Aa regular 400
            </span>
            <span className="text-body-lg-strong text-foreground">
              Aa bold 500
            </span>
            <span className="text-heading-sm text-foreground">
              Aa heading 600
            </span>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="long-form" title="Long form">
        <Prose>
          For docs and posts, keep paragraphs in a{" "}
          <InlineCode>max-w-prose</InlineCode> measure and use{" "}
          <InlineCode>text-body-lg</InlineCode> for long-form copy. The docs
          shell styles headings, lists, and code inside a prose column; previews
          and demos sit outside it in their own frame.
        </Prose>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["max-w-prose", "Caps the line length of long-form copy"],
            ["text-body-lg", "Body copy in docs, dialogs, and posts"],
            ["text-code", "Inline code and code samples"],
          ]}
        />
      </FoundationSection>
    </>
  )
}
