"use client"

import { useState } from "react"
import {
  Info,
} from "lucide-react"
import { Alert, AlertContent, AlertTitle } from "@minthe/ui/alert"
import { Button } from "@minthe/ui/button"
import { Checkbox } from "@minthe/ui/checkbox"
import { cn } from "@minthe/ui/cn"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"
import { Switch } from "@minthe/ui/switch"
import { brandThemeCode } from "@/content/get-started-content"
import {
  FoundationSection,
  InlineCode,
  PreviewStage,
  Prose,
  ProseCodeBlock,
  ProseTable,
  SubHeading,
} from "@/components/foundations/foundation-primitives"

const surfaceOptions = [
  { value: "card", label: "card", className: "bg-card" },
  { value: "background", label: "background", className: "bg-background" },
  { value: "secondary", label: "secondary", className: "bg-secondary" },
  { value: "muted", label: "muted", className: "bg-muted" },
  { value: "raised", label: "surface-raised", className: "bg-surface-raised" },
  { value: "sunken", label: "surface-sunken", className: "bg-surface-sunken" },
] as const

const textOptions = [
  { value: "foreground", label: "foreground", className: "text-foreground" },
  {
    value: "muted-foreground",
    label: "muted-foreground",
    className: "text-muted-foreground",
  },
  { value: "weak", label: "weak", className: "text-weak" },
  { value: "icon", label: "icon", className: "text-icon" },
] as const

const strokeOptions = [
  { value: "border", label: "border", className: "border-border" },
  {
    value: "stroke-strong",
    label: "stroke-strong",
    className: "border-stroke-strong",
  },
  { value: "brand", label: "brand", className: "border-brand" },
] as const

const groups = [
  { label: "backgrounds", span: 2 },
  { label: "interactive", span: 3 },
  { label: "borders", span: 3 },
  { label: "solid", span: 2 },
  { label: "text", span: 2 },
]

const graySteps = {
  light: [0.988, 0.976, 0.949, 0.918, 0.878, 0.851, 0.808, 0.745, 0.628, 0.533, 0.375, 0.196],
  dark: [0.13, 0.16, 0.2, 0.24, 0.28, 0.33, 0.38, 0.45, 0.55, 0.62, 0.74, 0.93],
}

const brandSteps = {
  light: {
    l: [0.985, 0.97, 0.94, 0.91, 0.88, 0.84, 0.77, 0.68, 0.65, 0.73, 0.52, 0.34],
    c: [0.01, 0.02, 0.04, 0.06, 0.08, 0.09, 0.1, 0.11, 0.13, 0.12, 0.1, 0.07],
  },
  dark: {
    l: [0.18, 0.23, 0.28, 0.34, 0.4, 0.47, 0.55, 0.63, 0.72, 0.78, 0.82, 0.88],
    c: [0.03, 0.04, 0.05, 0.07, 0.08, 0.1, 0.11, 0.12, 0.13, 0.12, 0.1, 0.07],
  },
}

const otherHues = [
  { name: "red", hue: 25 },
  { name: "orange", hue: 55 },
  { name: "green", hue: 145 },
  { name: "teal", hue: 175 },
  { name: "sky", hue: 215 },
  { name: "blue", hue: 260 },
  { name: "violet", hue: 300 },
  { name: "plum", hue: 330 },
  { name: "crimson", hue: 350 },
]

function hueColor(hue: number, step: number, mode: "light" | "dark") {
  const lightL = [0.98, 0.96, 0.93, 0.9, 0.86, 0.82, 0.75, 0.67, 0.58, 0.62, 0.49, 0.32]
  const darkL = [0.2, 0.25, 0.31, 0.37, 0.43, 0.5, 0.58, 0.66, 0.74, 0.7, 0.78, 0.9]
  const c = [0.02, 0.03, 0.05, 0.07, 0.09, 0.11, 0.13, 0.15, 0.17, 0.16, 0.14, 0.1]
  const l = mode === "light" ? lightL[step] : darkL[step]
  return `oklch(${l} ${c[step]} ${hue})`
}

function ScaleRow({
  name,
  mode,
  colors,
}: {
  name: string
  mode: "light" | "dark"
  colors: string[]
}) {
  return (
    <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2">
      <span className="font-mono text-meta-sm text-weak">{name}</span>
      <ul className="grid grid-cols-12 gap-1">
        {colors.map((color, index) => (
          <li
            key={index}
            title={`${name}-${index + 1}`}
            className="aspect-square rounded-sm border border-border"
            style={{ backgroundColor: color }}
          >
            <span className="sr-only">{`${name} ${index + 1} ${mode}`}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SwatchCell({
  className,
  label,
}: {
  className: string
  label?: string
}) {
  return (
    <span className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className={cn(
          "inline-block size-4 shrink-0 rounded-sm border border-border",
          className
        )}
      />
      <span className="font-mono text-code-sm text-foreground">
        {label ?? className}
      </span>
    </span>
  )
}

export function ColorFoundation() {
  const [surface, setSurface] = useState("card")
  const [text, setText] = useState("foreground")
  const [stroke, setStroke] = useState("border")
  const [showBorder, setShowBorder] = useState(true)
  const [mode, setMode] = useState<"light" | "dark">("light")

  const surfaceOption =
    surfaceOptions.find((option) => option.value === surface) ?? surfaceOptions[0]
  const textOption =
    textOptions.find((option) => option.value === text) ?? textOptions[0]
  const strokeOption =
    strokeOptions.find((option) => option.value === stroke) ?? strokeOptions[0]

  const grayColors = graySteps[mode].map((l) => `oklch(${l} 0 0)`)
  const brandColors = brandSteps[mode].l.map((l, index) =>
    `oklch(${l} ${brandSteps[mode].c[index]} 175)`
  )

  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Color token preview" className="items-stretch">
          <div className="flex w-full max-w-md flex-col gap-4">
            <div className="flex justify-center py-4">
              <div
                className={cn(
                  "flex w-full flex-col gap-1 rounded-lg border p-5 shadow-weak",
                  surfaceOption.className,
                  textOption.className,
                  showBorder ? strokeOption.className : "border-transparent"
                )}
              >
                <p className="text-body-lg-strong">Your site is live</p>
                <p className="text-body">
                  Builds take about a minute.
                </p>
              </div>
            </div>
            <div className="flex flex-col overflow-hidden rounded-md bg-card shadow-weak">
              <div className="flex min-h-11 items-center justify-between gap-4 px-4 py-1.5">
                <span className="text-label text-foreground">surface</span>
                <SegmentedControl
                  value={[surface]}
                  onValueChange={(values) => {
                    if (values[0]) setSurface(values[0])
                  }}
                  aria-label="Preview surface"
                  className="flex-wrap"
                >
                  {surfaceOptions.map((option) => (
                    <SegmentedControlItem key={option.value} value={option.value}>
                      {option.label}
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
              <div className="flex min-h-11 items-center justify-between gap-4 border-t border-border px-4 py-1.5">
                <span className="text-label text-foreground">text</span>
                <SegmentedControl
                  value={[text]}
                  onValueChange={(values) => {
                    if (values[0]) setText(values[0])
                  }}
                  aria-label="Preview text color"
                  className="flex-wrap"
                >
                  {textOptions.map((option) => (
                    <SegmentedControlItem key={option.value} value={option.value}>
                      {option.label}
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
              <div className="flex min-h-11 items-center justify-between gap-4 border-t border-border px-4 py-1.5">
                <span className="text-label text-foreground">stroke</span>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={showBorder}
                    onCheckedChange={setShowBorder}
                    aria-label="Show border"
                  />
                  <SegmentedControl
                    value={[stroke]}
                    onValueChange={(values) => {
                      if (values[0]) setStroke(values[0])
                    }}
                    aria-label="Preview stroke color"
                  >
                    {strokeOptions.map((option) => (
                      <SegmentedControlItem
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </SegmentedControlItem>
                    ))}
                  </SegmentedControl>
                </div>
              </div>
            </div>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="surfaces" title="Surfaces">
        <Prose>
          A field sits one step above its ground, the surface behind it. If a
          field and its ground match, move the ground down, not the field.
        </Prose>
        <PreviewStage label="Surfaces nested from page to field" className="min-h-[300px]">
          <div className="flex w-full max-w-md flex-col gap-3 rounded-xl bg-background p-4 shadow-weak">
            <span className="font-mono text-meta-sm text-weak">
              background · page
            </span>
            <div className="flex flex-col gap-2.5 rounded-xl bg-card px-4 pt-3.5 pb-4 shadow-weak">
              <span className="font-mono text-meta-sm text-weak">
                card · card
              </span>
              <div className="flex h-8 items-center rounded-md bg-surface-raised px-2.5 shadow-weak">
                <span className="font-mono text-meta-sm text-weak">
                  surface-raised · field
                </span>
              </div>
              <div className="flex h-8 items-center rounded-md bg-muted px-2.5">
                <span className="font-mono text-meta-sm text-weak">
                  muted · well
                </span>
              </div>
              <div className="flex h-8 items-center rounded-md bg-surface-sunken px-2.5">
                <span className="font-mono text-meta-sm text-weak">
                  surface-sunken · deepest well
                </span>
              </div>
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            [
              <SwatchCell key="sunken" className="bg-surface-sunken" label="bg-surface-sunken" />,
              "The deepest well: frames around code, images, and video",
            ],
            [
              <SwatchCell key="muted" className="bg-muted" label="bg-muted" />,
              "Wells, tracks, and disabled fields",
            ],
            [
              <SwatchCell key="background" className="bg-background" label="bg-background" />,
              "The page",
            ],
            [
              <SwatchCell key="card" className="bg-card" label="bg-card" />,
              "Cards, and fields on the page",
            ],
            [
              <SwatchCell key="secondary" className="bg-secondary" label="bg-secondary" />,
              "Fields on a card and secondary buttons",
            ],
            [
              <SwatchCell key="popover" className="bg-popover" label="bg-popover" />,
              "Tooltips and toasts",
            ],
            [
              <SwatchCell key="primary" className="bg-primary" label="bg-primary" />,
              "Primary buttons",
            ],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="text-and-icons" title="Text and icons">
        <Prose>
          Text on surfaces uses three inks, from weak to strong, plus one ink
          for each solid fill. Icons have their own ladder, so never put a text
          token on an icon or an icon token on text.
        </Prose>
        <PreviewStage label="Text tokens">
          <div className="flex flex-col gap-1">
            <p className="text-subheading text-foreground">Your site is live</p>
            <p className="text-body-lg text-muted-foreground">
              Pushes to main go live in about a minute.
            </p>
            <p className="text-meta-sm text-weak">Updated 2 min ago</p>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["text-foreground", "Headings and values"],
            ["text-muted-foreground", "Body copy"],
            ["text-weak", "Meta, hints, and captions"],
            ["text-brand-foreground", "Text on a brand fill"],
            ["text-primary-foreground", "Text on an inverse fill"],
          ]}
        />
        <PreviewStage label="Icon tokens" className="min-h-[100px]">
          <div className="flex items-center gap-6">
            <Info aria-hidden="true" className="size-5 text-icon" />
            <Info aria-hidden="true" className="size-5 text-icon-muted" />
            <Info aria-hidden="true" className="size-5 text-icon-subtle" />
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["text-icon", "Icons that carry meaning"],
            ["text-icon-muted", "Quiet icons next to a label"],
            ["text-icon-subtle", "Decorative icons only"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="strokes" title="Strokes">
        <Prose>
          Four strokes run from barely visible to full ink. Most rules use{" "}
          <InlineCode>border-border</InlineCode>.
        </Prose>
        <PreviewStage label="Stroke tokens">
          <ul className="flex flex-wrap justify-center gap-7">
            {[
              { label: "weak", className: "border-border/40" },
              { label: "base", className: "border-border" },
              { label: "strong", className: "border-stroke-strong" },
              { label: "stronger", className: "border-stroke-stronger" },
            ].map((stroke) => (
              <li key={stroke.label} className="flex w-16 flex-col items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-14 rounded-md border bg-surface-raised",
                    stroke.className
                  )}
                />
                <span className="font-mono text-meta-sm text-weak">
                  {stroke.label}
                </span>
              </li>
            ))}
          </ul>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["border-border/40", "Nearly invisible, decorative only"],
            ["border-border", "Dividers and table rules"],
            ["border-stroke-strong", "Link underlines"],
            ["border-stroke-stronger", "The active tab indicator"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="brand-and-alerts" title="Brand and alerts">
        <Prose>
          The brand shows up as a fill, as the focus ring, and as the text of a
          selected item. Each alert kind has its own tint, line, icon, and text.
        </Prose>
        <PreviewStage label="Brand fills and the focus ring">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex h-8 w-56 items-center rounded-md bg-surface-raised px-2.5 text-body text-foreground shadow-focus-ring">
              docs.acme.com
            </div>
            <label className="flex items-center gap-2 text-body text-foreground">
              <Checkbox defaultChecked aria-label="Force HTTPS" />
              Force HTTPS
            </label>
            <Button variant="brand" size="base">
              Upgrade
            </Button>
            <span className="text-body text-brand">Selected item</span>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["bg-brand", "Brand buttons and checked controls"],
            ["shadow-focus-ring", "The focus ring: a 1px ring inside a 2px halo"],
          ]}
        />
        <SubHeading id="alerts">Alerts</SubHeading>
        <Prose>
          One set per kind: destructive, success, warning, and info.
        </Prose>
        <PreviewStage label="Alert colors" className="min-h-[260px]">
          <div className="flex w-full max-w-xl flex-col gap-2">
            <Alert variant="destructive">
              <AlertContent>
                <AlertTitle variant="destructive">
                  The domain could not be verified.
                </AlertTitle>
              </AlertContent>
            </Alert>
            <Alert variant="success">
              <AlertContent>
                <AlertTitle variant="success">Your domain is verified.</AlertTitle>
              </AlertContent>
            </Alert>
            <Alert variant="warning">
              <AlertContent>
                <AlertTitle variant="warning">
                  Your plan renews in 3 days.
                </AlertTitle>
              </AlertContent>
            </Alert>
            <Alert variant="info">
              <AlertContent>
                <AlertTitle variant="info">
                  Preview deployments are enabled.
                </AlertTitle>
              </AlertContent>
            </Alert>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["bg-destructive-surface", "The tint behind a destructive message"],
            ["text-destructive", "The message"],
            ["text-destructive-icon", "The icon"],
            ["border-destructive-border", "The hairline around the tint"],
          ]}
        />
        <Prose>
          The same four-part set exists for{" "}
          <InlineCode>success</InlineCode>, <InlineCode>warning</InlineCode>, and{" "}
          <InlineCode>info</InlineCode>.
        </Prose>
      </FoundationSection>

      <FoundationSection id="scales" title="Scales">
        <Prose>
          Under every token sits a step of a scale. Each scale has 12 solid
          steps, such as gray-1 to gray-12, and a step number does the same job
          in every hue. The default brand scale is Minthe green.
        </Prose>
        <PreviewStage
          label="Gray and brand scales"
          className="min-h-[240px] items-stretch"
        >
          <div className="flex w-full max-w-2xl flex-col gap-4">
            <SegmentedControl
              value={[mode]}
              onValueChange={(values) => {
                if (values[0]) setMode(values[0] as "light" | "dark")
              }}
              aria-label="Scale mode"
              className="self-start"
            >
              <SegmentedControlItem value="light">Light</SegmentedControlItem>
              <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
            </SegmentedControl>
            <div className="flex flex-col gap-2">
              <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-2">
                <span />
                <div className="grid grid-cols-12 gap-1 text-center font-mono text-[0.65rem] text-weak">
                  {Array.from({ length: 12 }, (_, index) => (
                    <span key={index}>{index + 1}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-2">
                <span />
                <div className="hidden grid-cols-12 gap-1 font-mono text-[0.65rem] text-weak sm:grid">
                  {groups.map((group) => (
                    <span
                      key={group.label}
                      style={{
                        gridColumn: `span ${group.span} / span ${group.span}`,
                      }}
                      className="truncate"
                    >
                      {group.label}
                    </span>
                  ))}
                </div>
              </div>
              <ScaleRow name="gray" mode={mode} colors={grayColors} />
              <ScaleRow name="brand" mode={mode} colors={brandColors} />
            </div>
          </div>
        </PreviewStage>
        <SubHeading id="other-hues">Other hues</SubHeading>
        <Prose>
          The same 12 steps exist for red, orange, green, teal, sky, blue,
          violet, plum, and crimson.
        </Prose>
        <PreviewStage
          label="Other hues"
          className="min-h-[200px] items-stretch"
        >
          <div className="grid w-full grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherHues.map((hue) => (
              <div key={hue.name} className="flex flex-col gap-1.5">
                <span className="font-mono text-meta-sm text-weak">
                  {hue.name}
                </span>
                <ul className="grid grid-cols-12 gap-0.5">
                  {Array.from({ length: 12 }, (_, step) => (
                    <li
                      key={step}
                      title={`${hue.name}-${step + 1}`}
                      className="aspect-square rounded-sm border border-border"
                      style={{ backgroundColor: hueColor(hue.hue, step, mode) }}
                    >
                      <span className="sr-only">{`${hue.name} ${step + 1}`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="your-brand" title="Your brand">
        <Prose>
          Pass one color to <InlineCode>createTheme</InlineCode> and load the CSS
          that <InlineCode>themeToCss</InlineCode> returns. The brand fill keeps
          your exact color. Text tokens move until they reach 4.5:1 on the
          surfaces they sit on, and icon tokens and the focus ring until they
          reach 3:1.
        </Prose>
        <ProseCodeBlock code={brandThemeCode} language="tsx" title="theme.ts" />
        <SubHeading id="text-selection">Text selection</SubHeading>
        <Prose>
          The theme entry defines <InlineCode>--selection</InlineCode>, a tint
          of the brand mixed into the page. Selected text sits on that tint in{" "}
          <InlineCode>--foreground</InlineCode>. These are CSS variables only;
          there is no Tailwind utility.
        </Prose>
        <PreviewStage label="Text selection" className="min-h-[100px]">
          <p className="max-w-md text-body-lg text-muted-foreground">
            Selected text{" "}
            <span className="rounded-sm bg-selection px-0.5 text-foreground">
              sits on --selection
            </span>
            , a tint of the brand mixed into the page.
          </p>
        </PreviewStage>
        <ul className="flex max-w-[680px] list-disc flex-col gap-2 pl-5 text-body-lg text-muted-foreground marker:text-icon">
          <li>Highlight, Badge, Alert, and OTP input keep their own selection colors.</li>
          <li>
            Code block takes the same band and text color. Its syntax colors
            give way while the text is selected.
          </li>
          <li>Images, video, and SVG get the band at 35% opacity.</li>
          <li>
            To change the colors for part of a page, set both variables on that
            element. Only the generated values are checked for contrast, so
            your own pair has to reach 4.5:1 itself.
          </li>
        </ul>
      </FoundationSection>
    </>
  )
}
