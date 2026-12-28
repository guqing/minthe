"use client"

import { useState, type CSSProperties, type ReactNode } from "react"
import { Alert, AlertContent, AlertTitle } from "@minthe-ui/ui/alert"
import { Checkbox } from "@minthe-ui/ui/checkbox"
import { Switch } from "@minthe-ui/ui/switch"
import { cn } from "@minthe-ui/ui/cn"
import { Heading } from "@/components/docs-heading"
import { brandThemeCode } from "@/content/get-started-content"
import {
  FoundationContent,
  FoundationStage,
  InlineCode,
  Prose,
  ProseCodeBlock,
  Swatch,
  TextTable,
} from "@/components/foundations/foundation-primitives"
import { FoundationPlayground } from "@/components/foundations/foundation-playground"

const surfaceOptions = [
  { value: "sunken-2", label: "sunken-2", className: "bg-surface-main-surface-sunken-2" },
  { value: "sunken-1", label: "sunken-1", className: "bg-surface-main-surface-sunken-1" },
  { value: "0", label: "0", className: "bg-surface-main-surface-0" },
  { value: "1", label: "1", className: "bg-surface-main-surface-1" },
  { value: "2", label: "2", className: "bg-surface-main-surface-2" },
  { value: "3", label: "3", className: "bg-surface-main-surface-3" },
] as const

const textOptions = [
  { value: "weak", label: "weak", className: "text-text-main-weak" },
  { value: "base", label: "base", className: "text-text-main-base" },
  { value: "strong", label: "strong", className: "text-text-main-strong" },
] as const

const strokeOptions = ["weak", "base", "strong", "stronger"] as const

const scaleGroups = [
  { label: "backgrounds", span: 2 },
  { label: "interactive", span: 3 },
  { label: "borders", span: 3 },
  { label: "solid", span: 2 },
  { label: "text", span: 2 },
] as const

const otherHues = [
  "red",
  "orange",
  "green",
  "teal",
  "sky",
  "blue",
  "violet",
  "plum",
  "crimson",
] as const

function ScaleRow({ name }: { name: "gray" | "brand" }) {
  return (
    <div className="flex items-start">
      <div className="flex h-11 w-14 shrink-0 items-center">
        <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
          {name}
        </span>
      </div>
      <ul className="grid min-w-0 flex-1 grid-cols-12 gap-2">
        {Array.from({ length: 12 }, (_, index) => (
          <li key={index} className="flex flex-col items-center gap-2">
            <span
              className="aspect-square w-full rounded-6 shadow-weak-no-inset"
              style={{ background: `var(--${name}-${index + 1})` }}
            />
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              {index + 1}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function AlertRow({
  variant,
  children,
}: {
  variant: "destructive" | "success" | "warning" | "info"
  children: ReactNode
}) {
  return (
    <Alert
      variant={variant}
      className="min-h-0 items-start rounded-box-6 px-3"
    >
      <AlertContent>
        <AlertTitle variant={variant} className="text-15-bold">
          {children}
        </AlertTitle>
      </AlertContent>
    </Alert>
  )
}

const alertKinds = ["destructive", "success", "warning", "info"] as const

/** Four mini chips, one per alert kind, for the `*-alert-*` token rows. */
function AlertSwatch({
  kind,
}: {
  kind: "surface" | "text" | "icon" | "stroke"
}) {
  return (
    <span
      aria-hidden="true"
      className="me-2 inline-flex size-4 shrink-0 flex-wrap gap-0.5 rounded-4 forced-color-adjust-none print:[print-color-adjust:exact]"
    >
      {alertKinds.map((name) => (
        <span
          key={name}
          aria-hidden="true"
          className="size-[7px] rounded-2"
          style={{ background: `var(--${kind}-alert-${name})` }}
        />
      ))}
    </span>
  )
}

/** A chip that shows a 1px stroke token as a ring on a raised tile. */
function StrokeSwatch({ token }: { token: string }) {
  return (
    <span
      aria-hidden="true"
      className="me-2 inline-block size-4 shrink-0 rounded-4 forced-color-adjust-none print:[print-color-adjust:exact]"
      style={{
        background: "var(--surface-main-surface-2)",
        boxShadow: `inset 0 0 0 1px var(--stroke-main-${token})`,
      }}
    />
  )
}

export function ColorFoundation() {
  const [surface, setSurface] = useState("2")
  const [text, setText] = useState("base")
  const [stroke, setStroke] = useState("base")

  const surfaceOption =
    surfaceOptions.find((option) => option.value === surface) ?? surfaceOptions[4]
  const textOption =
    textOptions.find((option) => option.value === text) ?? textOptions[1]

  return (
    <FoundationContent>
      <FoundationPlayground
        label="Color playground preview"
        minHeight="min-h-60"
        controls={[
          {
            type: "select",
            label: "surface",
            value: surface,
            options: surfaceOptions.map(({ label, value }) => ({ label, value })),
            onChange: setSurface,
          },
          {
            type: "select",
            label: "text",
            value: text,
            options: textOptions.map(({ label, value }) => ({ label, value })),
            onChange: setText,
          },
          {
            type: "select",
            label: "stroke",
            value: stroke,
            options: strokeOptions.map((value) => ({ label: value, value })),
            onChange: setStroke,
          },
        ]}
      >
        <div
          className={cn(
            "flex w-90 max-w-full flex-col gap-0.5 rounded-box-10 p-5 shadow-[var(--shadow-part-inset),0_0_0_1px_var(--ring),var(--shadow-part-layer-1)]",
            surfaceOption.className,
            textOption.className
          )}
          style={
            { "--ring": `var(--stroke-main-${stroke})` } as CSSProperties
          }
        >
          <p className="text-15-bold">Your site is live</p>
          <p className="text-14-regular">Builds take about a minute.</p>
        </div>
      </FoundationPlayground>

      <Heading as="h2" id="surfaces">Surfaces</Heading>
      <Prose>
        A field sits one step above its ground, the surface behind it. If a
        field and its ground match, move the ground down, not the field.
      </Prose>
      <FoundationStage
        label="Surfaces nested from page to field"
        minHeight="min-h-75"
      >
        <div className="flex w-120 max-w-full flex-col gap-3 rounded-box-10 bg-surface-main-surface-0 p-4 shadow-weak-no-inset">
          <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
            surface-0 page
          </span>
          <div className="flex flex-col gap-2.5 rounded-box-10 bg-surface-main-surface-1 px-4 pt-3.5 pb-4 shadow-weak-no-inset">
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              surface-1 card
            </span>
            <div className="flex h-8 items-center rounded-6 bg-surface-main-surface-2 px-2.5 shadow-weak">
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                surface-2 field
              </span>
            </div>
            <div className="flex h-8 items-center rounded-6 bg-surface-main-surface-sunken-1 px-2.5">
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                sunken-1 well
              </span>
            </div>
          </div>
        </div>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          [<><Swatch token="surface-main-surface-sunken-2" /><code>bg-surface-main-surface-sunken-2</code></>, "The deepest well: frames around code, images, and video"],
          [<><Swatch token="surface-main-surface-sunken-1" /><code>bg-surface-main-surface-sunken-1</code></>, "Wells, tracks, and disabled fields"],
          [<><Swatch token="surface-main-surface-0" /><code>bg-surface-main-surface-0</code></>, "The page"],
          [<><Swatch token="surface-main-surface-1" /><code>bg-surface-main-surface-1</code></>, "Cards, and fields on the page"],
          [<><Swatch token="surface-main-surface-2" /><code>bg-surface-main-surface-2</code></>, "Fields on a card and secondary buttons"],
          [<><Swatch token="surface-main-surface-3" /><code>bg-surface-main-surface-3</code></>, "Tooltips and toasts"],
          [<><Swatch token="surface-main-inverse" /><code>bg-surface-main-inverse</code></>, "Primary buttons"],
        ]}
      />

      <Heading as="h2" id="text-and-icons">Text and icons</Heading>
      <Prose>
        Text on surfaces uses three inks, from weak to strong, plus one ink for
        each solid fill. Icons have their own ladder, so never put a text token
        on an icon or an icon token on text.
      </Prose>
      <FoundationStage label="Text tokens" minHeight="min-h-50">
        <div className="flex flex-col gap-1">
          <p className="text-h3 text-text-main-strong">Your site is live</p>
          <p className="text-15-regular text-text-main-base">
            Pushes to main go live in about a minute.
          </p>
          <p className="text-13-regular text-text-main-weak">
            Updated 2 min ago
          </p>
        </div>
      </FoundationStage>
      <TextTable
        caption="Text"
        head={["Class", "Use"]}
        rows={[
          [<><Swatch token="text-main-strong" /><code>text-text-main-strong</code></>, "Headings and values"],
          [<><Swatch token="text-main-base" /><code>text-text-main-base</code></>, "Body copy"],
          [<><Swatch token="text-main-weak" /><code>text-text-main-weak</code></>, "Meta, hints, and captions"],
          [<><Swatch token="text-main-on-brand" /><code>text-text-main-on-brand</code></>, "Text on a brand fill"],
          [<><Swatch token="text-main-on-inverse" /><code>text-text-main-on-inverse</code></>, "Text on an inverse fill"],
        ]}
      />
      <TextTable
        caption="Icons"
        head={["Class", "Use"]}
        rows={[
          [<><Swatch token="icon-main-base" /><code>text-icon-main-base</code></>, "Icons that carry meaning"],
          [<><Swatch token="icon-main-weak" /><code>text-icon-main-weak</code></>, "Quiet icons next to a label"],
          [<><Swatch token="icon-main-weaker" /><code>text-icon-main-weaker</code></>, "Decorative icons only"],
        ]}
      />

      <Heading as="h2" id="strokes">Strokes</Heading>
      <Prose>
        Four strokes run from barely visible to full ink. Most rules use{" "}
        <InlineCode>base</InlineCode>.
      </Prose>
      <FoundationStage label="Stroke tokens" minHeight="min-h-50">
        <ul className="flex flex-wrap justify-center gap-7">
          {strokeOptions.map((name) => (
            <li
              key={name}
              className="flex w-16 flex-col items-center gap-2.5"
            >
              <span
                className="size-14 rounded-6 bg-surface-main-surface-2 shadow-[inset_0_0_0_1px_var(--ring)]"
                style={
                  { "--ring": `var(--stroke-main-${name})` } as CSSProperties
                }
              />
              <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          [
            <>
              <StrokeSwatch token="weak" />
              <code>border-stroke-main-weak</code>
            </>,
            "Nearly invisible, decorative only",
          ],
          [
            <>
              <StrokeSwatch token="base" />
              <code>border-stroke-main-base</code>
            </>,
            "Dividers and table rules",
          ],
          [
            <>
              <StrokeSwatch token="strong" />
              <code>border-stroke-main-strong</code>
            </>,
            "Link underlines",
          ],
          [
            <>
              <StrokeSwatch token="stronger" />
              <code>border-stroke-main-stronger</code>
            </>,
            "The active tab indicator",
          ],
        ]}
      />

      <Heading as="h2" id="brand-and-alerts">Brand and alerts</Heading>
      <Prose>
        The brand shows up as a fill, as the focus ring, and as the text of a
        selected item. Each alert kind has its own tint, line, icon, and text.
      </Prose>
      <FoundationStage
        label="Brand fills and the focus ring"
        minHeight="min-h-50"
      >
        <div className="flex flex-wrap items-center justify-center gap-8">
          <input
            aria-label="Domain"
            readOnly
            value="docs.acme.com"
            className="flex h-8 w-60 items-center rounded-6 border-0 bg-surface-main-surface-2 px-2.5 text-14-regular text-text-main-strong shadow-weak-focus outline-none"
          />
          <label className="flex items-center gap-2 text-13-bold text-text-main-strong">
            <Checkbox
              defaultChecked
              aria-label="Force HTTPS"
              className="size-3.75 rounded-check border-0 bg-surface-main-surface-2 shadow-weak data-checked:bg-surface-brand-base data-checked:shadow-weak-brand"
            />
            Force HTTPS
          </label>
          <label className="flex items-center gap-2.5 text-13-bold text-text-main-strong">
            <Switch
              size="small"
              defaultChecked
              aria-label="Preview deployments"
              className="h-5 w-7 rounded-3 bg-surface-main-surface-sunken-1 shadow-[var(--shadow-part-border-inverse),var(--shadow-part-layer-1)] data-checked:bg-surface-brand-base"
            />
            Preview deployments
          </label>
        </div>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          [
            <>
              <Swatch token="surface-brand-base" />
              <code>bg-surface-brand-base</code>
            </>,
            "Brand buttons and checked controls",
          ],
          [
            <>
              <Swatch token="stroke-brand-focus" />
              <code>shadow-focus-ring</code>
            </>,
            <>The focus ring: a 1px <InlineCode>stroke-brand-focus</InlineCode> line inside a 2px halo</>,
          ],
        ]}
      />

      <Heading as="h3" id="alerts">Alerts</Heading>
      <Prose>
        One set per kind: <InlineCode>destructive</InlineCode>,{" "}
        <InlineCode>success</InlineCode>, <InlineCode>warning</InlineCode>, and{" "}
        <InlineCode>info</InlineCode>.
      </Prose>
      <FoundationStage label="Alert colors" minHeight="min-h-70">
        <div className="flex w-105 max-w-full flex-col gap-2">
          <AlertRow variant="destructive">
            The domain could not be verified.
          </AlertRow>
          <AlertRow variant="success">
            Your domain is verified.
          </AlertRow>
          <AlertRow variant="warning">
            Your plan renews in 3 days.
          </AlertRow>
          <AlertRow variant="info">
            Preview links now use the new name.
          </AlertRow>
        </div>
      </FoundationStage>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          [
            <>
              <AlertSwatch kind="surface" />
              <code>bg-surface-alert-*</code>
            </>,
            "The tint behind the message",
          ],
          [
            <>
              <AlertSwatch kind="text" />
              <code>text-text-alert-*</code>
            </>,
            "The message",
          ],
          [
            <>
              <AlertSwatch kind="icon" />
              <code>text-icon-alert-*</code>
            </>,
            "The icon",
          ],
          [
            <>
              <AlertSwatch kind="stroke" />
              <code>border-stroke-alert-*</code>
            </>,
            "The hairline around the tint",
          ],
        ]}
      />

      <Heading as="h2" id="scales">Scales</Heading>
      <Prose>
        Under every token sits a step of a scale. Each scale has 12 solid steps,
        such as <InlineCode>gray-1</InlineCode> to{" "}
        <InlineCode>gray-12</InlineCode>, and a step number does the same job in
        every hue. The brand and color scales also have 12 alpha steps, such as{" "}
        <InlineCode>brand-a1</InlineCode> to{" "}
        <InlineCode>brand-a12</InlineCode>. The default brand scale is Minthe
        green. The scales build on Radix Colors, with small adjustments.
      </Prose>
      <FoundationStage
        label="Gray and brand scales"
        minHeight="min-h-67.5"
      >
        <div className="flex w-full max-w-2xl flex-col gap-3.5">
          <div className="grid grid-cols-12 gap-2 ps-14">
            {scaleGroups.map((group) => (
              <div
                key={group.label}
                className="flex pb-1.5 shadow-[inset_0_calc(var(--hairline)*-1)_0_var(--stroke-main-strong)]"
                style={{
                  gridColumn: `span ${group.span} / span ${group.span}`,
                }}
              >
                <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                  {group.label}
                </span>
              </div>
            ))}
          </div>
          <ScaleRow name="gray" />
          <ScaleRow name="brand" />
        </div>
      </FoundationStage>
      <Heading as="h3" id="other-hues">Other hues</Heading>
      <Prose>
        The same 12 steps exist for <InlineCode>red</InlineCode>,{" "}
        <InlineCode>orange</InlineCode>, <InlineCode>green</InlineCode>,{" "}
        <InlineCode>teal</InlineCode>, <InlineCode>sky</InlineCode>,{" "}
        <InlineCode>blue</InlineCode>, <InlineCode>violet</InlineCode>,{" "}
        <InlineCode>plum</InlineCode>, and <InlineCode>crimson</InlineCode>,
        plus <InlineCode>white-a1</InlineCode> to{" "}
        <InlineCode>white-a16</InlineCode> and{" "}
        <InlineCode>black-a1</InlineCode> to{" "}
        <InlineCode>black-a16</InlineCode>.
      </Prose>
      <FoundationStage label="Other hues" minHeight="min-h-50">
        <div className="@container w-180.75 max-w-full">
          <div className="grid grid-cols-1 gap-x-6 gap-y-4.5 @min-[26rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
            {otherHues.map((hue) => (
              <div key={hue} className="flex flex-col gap-1.5">
                <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
                  {hue}
                </span>
                <ul className="grid grid-cols-12 gap-0.75">
                  {Array.from({ length: 12 }, (_, index) => (
                    <li
                      key={index}
                      className="aspect-square rounded-4 shadow-weak-no-inset"
                      style={{ background: `var(--${hue}-${index + 1})` }}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </FoundationStage>

      <Heading as="h2" id="your-brand">Your brand</Heading>
      <Prose>
        Pass one color to <InlineCode>createTheme</InlineCode> and load the CSS
        that <InlineCode>themeToCss</InlineCode> returns. The brand fill keeps
        your exact color. The text on a brand fill and the focus ring are
        adjusted until they reach 4.5:1 and 3:1 against the Minthe surfaces.
      </Prose>
      <ProseCodeBlock code={brandThemeCode} language="tsx" title="theme.ts" />

      <Heading as="h3" id="text-selection">Text selection</Heading>
      <Prose>
        <InlineCode>createTheme</InlineCode> also derives{" "}
        <InlineCode>--selection</InlineCode>, a tint of the brand mixed into the
        page. <InlineCode>theme.css</InlineCode> applies it in{" "}
        <InlineCode>::selection</InlineCode> with{" "}
        <InlineCode>--text-selection</InlineCode>, and exposes the{" "}
        <InlineCode>bg-selection</InlineCode> and{" "}
        <InlineCode>text-selection</InlineCode> utilities.
      </Prose>
      <ProseCodeBlock
        code={`::selection {
  background-color: var(--selection);
  color: var(--text-selection);
}`}
        language="css"
        title="theme.css"
      />
      <Prose>
        The generated selection text keeps its contrast on the tint. The theme
        does not retune the <InlineCode>text-main-*</InlineCode>,{" "}
        <InlineCode>icon-main-*</InlineCode>, or{" "}
        <InlineCode>stroke-main-*</InlineCode> ladders.
      </Prose>
      <ul>
        <li>Highlight, Badge, Alert, and OTP input keep their own selection colors.</li>
        <li>
          CodeBlock takes the same band and text color; its syntax colors give
          way while the text is selected.
        </li>
        <li>
          To change the colors for part of a page, set{" "}
          <InlineCode>--selection</InlineCode> and{" "}
          <InlineCode>--text-selection</InlineCode> on that element. Only the
          generated pair is checked for contrast, so your own pair has to reach
          4.5:1 itself.
        </li>
      </ul>
    </FoundationContent>
  )
}
