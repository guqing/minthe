"use client"

import { useState } from "react"
import { cn } from "@minthe/ui/cn"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  InlineCode,
  Prose,
  ProseCodeBlock,
  TextTable,
  TypeScaleTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const styleOptions = [
  { value: "h1", label: "h1" },
  { value: "h2", label: "h2" },
  { value: "h3", label: "h3" },
  { value: "h4", label: "h4" },
  { value: "15", label: "15" },
  { value: "14", label: "14" },
  { value: "13", label: "13" },
] as const

const weightOptions = [
  { value: "regular", label: "regular" },
  { value: "bold", label: "bold" },
] as const

const fontOptions = [
  { value: "sans", label: "sans" },
  { value: "mono", label: "mono" },
] as const

const headingClass: Record<string, string> = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
  h4: "text-h4",
}

const bodyClass: Record<string, { regular: string; bold: string }> = {
  "15": { regular: "text-15-regular", bold: "text-15-bold" },
  "14": { regular: "text-14-regular", bold: "text-14-bold" },
  "13": { regular: "text-13-regular", bold: "text-13-bold" },
}

const fontCode = `import localFont from "next/font/local";

const inter = localFont({
  src: "./InterVariable.woff2", variable: "--font-inter", weight: "100 900",
});
const mono = localFont({
  src: "./PaperMono.woff2", variable: "--font-paper-mono", weight: "100 800",
  adjustFontFallback: false,
});

<html className={\`\${inter.variable} \${mono.variable}\`}>`

export function TypographyFoundation() {
  const [style, setStyle] = useState("15")
  const [weight, setWeight] = useState("regular")
  const [font, setFont] = useState("sans")

  const sampleClass =
    headingClass[style] ??
    bodyClass[style]?.[weight as "regular" | "bold"] ??
    "text-15-regular"

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Typography playground preview"
        minHeight="min-h-50"
        controls={[
          {
            type: "select",
            label: "style",
            value: style,
            options: styleOptions.map((option) => ({
              label: option.label,
              value: option.value,
            })),
            onChange: setStyle,
          },
          {
            type: "segmented",
            label: "weight",
            value: weight,
            options: weightOptions.map((option) => ({
              label: option.label,
              value: option.value,
            })),
            onChange: setWeight,
          },
          {
            type: "segmented",
            label: "font",
            value: font,
            options: fontOptions.map((option) => ({
              label: option.label,
              value: option.value,
            })),
            onChange: setFont,
          },
        ]}
      >
        <p
          className={cn(
            "max-w-120 text-center text-text-main-strong",
            sampleClass,
            font === "mono" && "font-mono"
          )}
        >
          Deploy previews for every pull request
        </p>
      </FoundationPlayground>

      <Heading as="h2" id="scale">Scale</Heading>
      <Prose>
        The scale has 12 classes. Sizes and line heights are in rem, so text
        follows the browser font size. The numbers below are pixels at the
        default 16px root.
      </Prose>
      <TypeScaleTable
        caption="Headings"
        head={["Class", "Use", "Size/line, weight"]}
        rows={[
          {
            className: "text-h1",
            use: "Page title",
            size: "32/44  600",
            sampleClassName: "text-h1",
          },
          {
            className: "text-h2",
            use: "Section heading",
            size: "24/32  600",
            sampleClassName: "text-h2",
          },
          {
            className: "text-h3",
            use: "Group heading",
            size: "18/28  600",
            sampleClassName: "text-h3",
          },
          {
            className: "text-h4",
            use: "Small heading",
            size: "16/24  600",
            sampleClassName: "text-h4",
          },
        ]}
      />
      <TypeScaleTable
        caption="Body and interface"
        head={["Class", "Use", "Size/line, weight"]}
        rows={[
          {
            className: "text-15-bold",
            use: "Dialog titles and strong body",
            size: "15/24  500",
            sampleClassName: "text-15-bold",
          },
          {
            className: "text-15-regular",
            use: "Body copy in docs and dialogs",
            size: "15/24  400",
            sampleClassName: "text-15-regular",
          },
          {
            className: "text-14-bold",
            use: "Buttons, tab labels, and table cells",
            size: "14/20  500",
            sampleClassName: "text-14-bold",
          },
          {
            className: "text-14-regular",
            use: "The default text of an app",
            size: "14/20  400",
            sampleClassName: "text-14-regular",
          },
          {
            className: "text-13-bold",
            use: "Field labels, badges, and group labels",
            size: "13/20  500",
            sampleClassName: "text-13-bold",
          },
          {
            className: "text-13-regular",
            use: "Hints, captions, and meta",
            size: "13/20  400",
            sampleClassName: "text-13-regular",
          },
        ]}
      />
      <TypeScaleTable
        caption="Code"
        head={["Class", "Sample", "Size/line, weight"]}
        rows={[
          {
            className: "text-14-mono",
            use: "const css = themeToCss(theme)",
            size: "14/20  500",
            sampleClassName: "font-mono text-14-mono",
          },
          {
            className: "text-13-mono",
            use: "bg-surface-main-surface-1",
            size: "13/20  500",
            sampleClassName: "font-mono text-13-mono",
          },
        ]}
      />

      <Heading as="h2" id="fonts">Fonts</Heading>
      <Prose>
        Inter sets all text except code, which uses Paper Mono. Minthe ships no
        font files, so your app loads them and sets two variables.
      </Prose>
      <FoundationStage label="Fonts" minHeight="min-h-60">
        <ul className="flex flex-wrap justify-center gap-12">
          <li className="flex w-50 flex-col items-center gap-3">
            <span
              aria-hidden="true"
              className="font-sans text-[4rem]/18 font-medium tracking-[-0.02em] text-text-main-strong"
            >
              Aa
            </span>
            <span className="flex flex-col items-center">
              <span className="text-14-bold text-text-main-strong">
                Inter
              </span>
              <span className="text-13-regular text-text-main-weak">
                Variable, 100 to 900
              </span>
            </span>
          </li>
          <li className="flex w-50 flex-col items-center gap-3">
            <span
              aria-hidden="true"
              className="font-mono text-[4rem]/18 font-medium tracking-[-0.02em] text-text-main-strong"
            >
              Aa
            </span>
            <span className="flex flex-col items-center">
              <span className="text-14-bold text-text-main-strong">
                Paper Mono
              </span>
              <span className="text-13-regular text-text-main-weak">
                Variable, 100 to 800
              </span>
            </span>
          </li>
        </ul>
      </FoundationStage>
      <TextTable
        head={["Variable", "Use"]}
        rows={[
          ["--font-inter", "The sans face, behind font-sans"],
          ["--font-paper-mono", "The mono face, behind font-mono"],
        ]}
      />

      <Heading as="h3" id="load-them">Load them</Heading>
      <Prose>
        With <InlineCode>next/font</InlineCode>, set both variables on{" "}
        <InlineCode>&lt;html&gt;</InlineCode>.
      </Prose>
      <ProseCodeBlock code={fontCode} language="tsx" title="layout.tsx" />

      <Heading as="h2" id="weights">Weights</Heading>
      <Prose>
        Bold is 500 on purpose, and only headings go to 600. Each class already
        sets its weight, so never stack <InlineCode>font-medium</InlineCode> or{" "}
        <InlineCode>font-semibold</InlineCode> on top.
      </Prose>
      <FoundationStage label="Font weights" minHeight="min-h-50">
        <ul className="flex flex-wrap justify-center gap-6">
          <li className="flex w-30 flex-col items-center gap-2.5 text-center">
            <span className="text-[2.5rem]/12 font-normal tracking-[-0.02em] text-text-main-strong">
              Aa
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              regular 400
            </span>
          </li>
          <li className="flex w-30 flex-col items-center gap-2.5 text-center">
            <span className="text-[2.5rem]/12 font-medium tracking-[-0.02em] text-text-main-strong">
              Aa
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              bold 500
            </span>
          </li>
          <li className="flex w-30 flex-col items-center gap-2.5 text-center">
            <span className="text-[2.5rem]/12 font-semibold tracking-[-0.02em] text-text-main-strong">
              Aa
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              heading 600
            </span>
          </li>
        </ul>
      </FoundationStage>

      <Heading as="h2" id="long-form">Long form</Heading>
      <Prose>
        For docs and posts, keep paragraphs in a <InlineCode>max-w-prose</InlineCode>{" "}
        measure and use <InlineCode>text-15-regular</InlineCode>. This site wraps
        documentation copy in a <InlineCode>folium</InlineCode> column that styles
        bare headings, paragraphs, lists, and code. That stylesheet belongs to
        the docs, not to <InlineCode>@minthe/theme</InlineCode>.
      </Prose>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          ["folium", "The docs reading column on this site"],
          ["not-folium", "Takes a block back out of the reading column"],
        ]}
      />
    </FoundationContent>
  )
}
