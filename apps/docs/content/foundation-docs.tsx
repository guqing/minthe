import type { ReactNode } from "react"
import { ColorFoundation } from "@/components/foundations/color"
import { TypographyFoundation } from "@/components/foundations/typography"
import { RadiusFoundation } from "@/components/foundations/radius"
import { ShadowsFoundation } from "@/components/foundations/shadows"
import { SpacingFoundation } from "@/components/foundations/spacing"
import { LayoutFoundation } from "@/components/foundations/layout"
import { CursorFoundation } from "@/components/foundations/cursor"
import { HoverFoundation } from "@/components/foundations/hover"
import { MotionFoundation } from "@/components/foundations/motion"
import { FocusFoundation } from "@/components/foundations/focus"
import { IconsFoundation } from "@/components/foundations/icons"
import { AccessibilityFoundation } from "@/components/foundations/accessibility"

export type FoundationDoc = {
  slug: string
  title: string
  description: string
  sections: { id: string; label: string }[]
  content: ReactNode
  markdown: string
}

type DetailSection = {
  id: string
  label: string
  markdown: string
}

function detailMarkdown(sections: DetailSection[]) {
  return sections
    .map((section) => `## ${section.label}\n\n${section.markdown.trim()}`)
    .join("\n\n")
}

function mdTable(head: string[], rows: (string | number)[][]) {
  const escape = (cell: string | number) =>
    String(cell).replace(/\|/g, "\\|").replace(/\n/g, " ")
  return [
    `| ${head.join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(escape).join(" | ")} |`),
  ].join("\n")
}

const colorDescription =
  "Every color is a token with one job. Pick the surface first, then the text and the line that sit on it."
const typographyDescription =
  "One class sets the size, line height, tracking, and weight. Pick the class by role."
const radiusDescription =
  "One input sets every corner. Pick the class by the role of the part."
const shadowsDescription =
  "Shadows lift a part off the page. Each class stacks the same few layers, tuned for light and dark."
const spacingDescription =
  "Spacing is the Tailwind 4px step. A few sizes repeat everywhere, so parts line up."
const layoutDescription =
  "Three page widths, the Tailwind breakpoints, and logical properties, so every page also works right to left."
const cursorDescription =
  "Controls show the platform arrow and links show the hand. One rule switches controls to the hand."
const hoverDescription =
  "Hover tints a part in place. Filled parts mix in a little ink; transparent parts get a flat overlay."
const motionDescription =
  "Motion is short and settles softly. Most parts do not move at all."
const focusDescription =
  "One ring for every part you can reach with the keyboard, in the brand color."
const iconsDescription =
  "Bring your own icons. Components size and color them, so you only pass the glyph."
const accessibilityDescription =
  "Components handle focus, names, targets, and motion. This page lists what is built in and what is left to you."

const colorSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview switches the surface, text, and stroke tokens live, with a toggle for the border.",
  },
  {
    id: "surfaces",
    label: "Surfaces",
    markdown: `A field sits one step above its ground, the surface behind it. If a field and its ground match, move the ground down, not the field.

${mdTable(
  ["Class", "Use"],
  [
    ["bg-surface-sunken", "The deepest well: frames around code, images, and video"],
    ["bg-muted", "Wells, tracks, and disabled fields"],
    ["bg-background", "The page"],
    ["bg-card", "Cards, and fields on the page"],
    ["bg-secondary", "Fields on a card and secondary buttons"],
    ["bg-popover", "Tooltips and toasts"],
    ["bg-primary", "Primary buttons"],
  ]
)}`,
  },
  {
    id: "text-and-icons",
    label: "Text and icons",
    markdown: `Text on surfaces uses three inks, from weak to strong, plus one ink for each solid fill. Icons have their own ladder, so never put a text token on an icon or an icon token on text.

${mdTable(["Class", "Use"], [
  ["text-foreground", "Headings and values"],
  ["text-muted-foreground", "Body copy"],
  ["text-weak", "Meta, hints, and captions"],
  ["text-brand-foreground", "Text on a brand fill"],
  ["text-primary-foreground", "Text on an inverse fill"],
])}

${mdTable(["Class", "Use"], [
  ["text-icon", "Icons that carry meaning"],
  ["text-icon-muted", "Quiet icons next to a label"],
  ["text-icon-subtle", "Decorative icons only"],
])}`,
  },
  {
    id: "strokes",
    label: "Strokes",
    markdown: `Four strokes run from barely visible to full ink. Most rules use \`border-border\`.

${mdTable(["Class", "Use"], [
  ["border-border/40", "Nearly invisible, decorative only"],
  ["border-border", "Dividers and table rules"],
  ["border-stroke-strong", "Link underlines"],
  ["border-stroke-stronger", "The active tab indicator"],
])}`,
  },
  {
    id: "brand-and-alerts",
    label: "Brand and alerts",
    markdown: `The brand shows up as a fill, as the focus ring, and as the text of a selected item. Each alert kind has its own tint, line, icon, and text.

${mdTable(["Class", "Use"], [
  ["bg-brand", "Brand buttons and checked controls"],
  ["shadow-focus-ring", "The focus ring: a 1px ring inside a 2px halo"],
])}

### Alerts

One set per kind: destructive, success, warning, and info.

${mdTable(["Class", "Use"], [
  ["bg-destructive-surface", "The tint behind a destructive message"],
  ["text-destructive", "The message"],
  ["text-destructive-icon", "The icon"],
  ["border-destructive-border", "The hairline around the tint"],
])}

The same four-part set exists for \`success\`, \`warning\`, and \`info\`.`,
  },
  {
    id: "scales",
    label: "Scales",
    markdown: `Under every token sits a step of a scale. Each scale has 12 solid steps, such as gray-1 to gray-12, and a step number does the same job in every hue. The default brand scale is Minthe green.

The same 12 steps exist for red, orange, green, teal, sky, blue, violet, plum, and crimson.`,
  },
  {
    id: "your-brand",
    label: "Your brand",
    markdown: `Pass one color to \`createTheme\` and load the CSS that \`themeToCss\` returns. The brand fill keeps your exact color. Text tokens move until they reach 4.5:1 on the surfaces they sit on, and icon tokens and the focus ring until they reach 3:1.

\`\`\`tsx
import { createTheme, themeToCss } from "@minthe/theme/theming";

const css = themeToCss(createTheme({ brand: { light: "#3e63dd" } }));

// then, on the html element
<html data-minthe-theme>
\`\`\`

### Text selection

The theme entry defines \`--selection\`, a tint of the brand mixed into the page. Selected text sits on that tint in \`--foreground\`. These are CSS variables only; there is no Tailwind utility.

- Highlight, Badge, Alert, and OTP input keep their own selection colors.
- Code block takes the same band and text color.
- Images, video, and SVG get the band at 35% opacity.
- To change the colors for part of a page, set both variables on that element.`,
  },
]

const typographySections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview switches size (15, 14, 13), weight (regular, bold), and family (sans, mono) live.",
  },
  {
    id: "scale",
    label: "Scale",
    markdown: `The scale has 12 classes. Sizes and line heights are in rem, so text follows the browser font size. The numbers below are pixels at the default 16px root.

${mdTable(["Class", "Use", "Size/line, weight"], [
  ["text-title", "Page title", "32/44 600"],
  ["text-heading", "Section heading", "24/32 600"],
  ["text-subheading", "Group heading", "18/28 600"],
  ["text-heading-sm", "Small heading", "16/24 600"],
  ["text-body-lg-strong", "Dialog titles and strong body", "15/24 500"],
  ["text-body-lg", "Body copy in docs and dialogs", "15/24 400"],
  ["text-label", "Buttons, tab labels, and table cells", "14/20 500"],
  ["text-body", "The default text of an app", "14/20 400"],
  ["text-meta", "Field labels, badges, and group labels", "13/20 500"],
  ["text-meta-sm", "Hints, captions, and meta", "13/20 400"],
  ["text-code", "Code samples", "14/20 500 mono"],
  ["text-code-sm", "Inline code and code labels", "13/20 500 mono"],
])}`,
  },
  {
    id: "fonts",
    label: "Fonts",
    markdown: `Inter sets all text except code, which uses Paper Mono. Minthe ships no font files of its own, so the theme imports them from \`@fontsource-variable\` and sets two variables.

${mdTable(["Variable", "Use"], [
  ["--font-inter", "The sans face, behind font-sans"],
  ["--font-paper-mono", "The mono face, behind font-mono"],
])}

### Load them

With \`next/font\`, set both variables on \`<html>\`.

\`\`\`tsx
import localFont from "next/font/local";

const inter = localFont({ src: "./InterVariable.woff2", variable: "--font-inter", weight: "100 900" });
const mono = localFont({ src: "./PaperMono.woff2", variable: "--font-paper-mono", weight: "100 800" });

<html className={\`\${inter.variable} \${mono.variable}\`}>
\`\`\``,
  },
  {
    id: "weights",
    label: "Weights",
    markdown:
      "Bold is 500 on purpose, and only headings go to 600. Each class already sets its weight, so never stack `font-medium` or `font-semibold` on top.",
  },
  {
    id: "long-form",
    label: "Long form",
    markdown: `For docs and posts, keep paragraphs in a \`max-w-prose\` measure and use \`text-body-lg\` for long-form copy. The docs shell styles headings, lists, and code inside a prose column; previews and demos sit outside it in their own frame.

${mdTable(["Class", "Use"], [
  ["max-w-prose", "Caps the line length of long-form copy"],
  ["text-body-lg", "Body copy in docs, dialogs, and posts"],
  ["text-code", "Inline code and code samples"],
])}`,
  },
]

const radiusSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview slides the radius input from 0px to 24px and scales the sample card, field, and buttons.",
  },
  {
    id: "scale",
    label: "Scale",
    markdown: `Mentha derives its radii from one input, which defaults to 6px. Minthe exposes the resulting control steps as semantic classes. Pick the class by role, not by the pixels you want today.

${mdTable(["Class", "Use"], [
  ["rounded-sm", "Badges, segments, tree rows, and other parts up to 24px tall"],
  ["rounded-md", "Buttons, fields, selects, and segmented controls"],
  ["rounded-full", "Switches, avatars, and pills"],
])}`,
  },
  {
    id: "boxes",
    label: "Boxes",
    markdown: `Larger surfaces use box radii. They follow the same input but stop growing, so a big card never turns into a pill. Anything taller than about 40px, or with a height that can grow, takes a box class.

${mdTable(["Class", "Use"], [
  ["rounded-lg", "Popovers, menus, alerts, cards, and code blocks"],
  ["rounded-xl", "Dialogs, drawers, tables, frames, and media"],
])}`,
  },
  {
    id: "how-it-scales",
    label: "How it scales",
    markdown: `The default input is 6px. Above 6px every radius moves by the same amount; below 6px they shrink together, so a 0px theme makes everything square. The four Minthe tokens are:

${mdTable(["Class", "Default value", "Use"], [
  ["rounded-sm", "4px", "Badges, segments, tree rows, and other parts up to 24px tall"],
  ["rounded-md", "6px", "Buttons, fields, selects, checkboxes, and segmented controls"],
  ["rounded-lg", "8px", "Cards, popovers, menus, alerts, and code blocks"],
  ["rounded-xl", "10px", "Dialogs, drawers, tables, frames, and media"],
])}`,
  },
  {
    id: "nesting",
    label: "Nesting",
    markdown: `A box inside a box takes a smaller radius, so the corners stay parallel. A panel inside a \`rounded-xl p-1\` shell uses \`rounded-lg\`; rows inside that panel use \`rounded-md\`.

${mdTable(["Class", "Use"], [
  ["rounded-lg", "A panel inside a rounded-xl p-1 shell"],
  ["rounded-md", "Rows inside that panel"],
  ["rounded-sm", "Badges and inline chips inside a row"],
])}`,
  },
  {
    id: "change-it",
    label: "Change it",
    markdown: `Change the radius tokens once in your theme, not on individual components. Keep the four roles aligned when you override them.

\`\`\`css
@theme inline {
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 10px;
}
\`\`\`

\`className\` on a Minthe component still only accepts layout classes. If one part needs a different shape, ask for a prop or variant rather than overriding its radius.`,
  },
]

const shadowsSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview switches the elevation of a card between weak, base, strong, and stronger.",
  },
  {
    id: "elevation",
    label: "Elevation",
    markdown: `Elevation has four steps, plus \`shadow-toast\`. The higher a part floats over the page, the more layers it stacks.

${mdTable(["Class", "Use"], [
  ["shadow-weak", "Controls and cards at rest"],
  ["shadow-base", "Popovers, menus, and selects"],
  ["shadow-strong", "Dialogs"],
  ["shadow-stronger", "Drawers and large overlays"],
  ["shadow-toast", "Toasts, the same layers as shadow-stronger"],
])}`,
  },
  {
    id: "parts",
    label: "Parts",
    markdown: `Every shadow stacks the same parts. The parts change per theme, so a class never needs a \`dark:\` variant.

${mdTable(["Variable", "Use"], [
  ["--shadow-part-layer-1", "The closest, tightest layer"],
  ["--shadow-part-layer-2 / -3 / -4", "Softer layers farther out"],
  ["--shadow-part-border", "The hairline ring around the part"],
  ["--shadow-part-inset", "The light inner edge"],
])}`,
  },
  {
    id: "states",
    label: "States",
    markdown: `Some classes swap the ring for a state ring. They keep the lift, so the part does not jump.

${mdTable(["Class", "Use"], [
  ["shadow-weak-focus", "A focused raised control"],
  ["shadow-weak-destructive", "An invalid field, and a focused destructive button"],
  ["shadow-weak-brand", "A brand fill, such as a checked box or a brand button"],
  ["shadow-weak-no-inset", "shadow-weak without the inner edge, for a frame whose children cover it"],
])}`,
  },
  {
    id: "hairlines",
    label: "Hairlines",
    markdown: `Rings are box shadows, so they take no space. They are one device pixel wide on a 2× screen, and \`--hairline\` keeps them at 0.5px at any zoom.

\`\`\`tsx
<div className="relative rounded-lg shadow-weak-no-inset after:absolute after:inset-0 after:rounded-lg after:shadow-(--shadow-part-inset)">
\`\`\`

${mdTable(["Name", "Use"], [
  ["--hairline", "0.5px at 1× and 2×, and scales down on 3× screens"],
  ["after:", "Move the inner edge here when children have their own fill"],
])}`,
  },
]

const spacingSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview switches the gap between a pair of buttons from 0.5 to 4.",
  },
  {
    id: "scale",
    label: "Scale",
    markdown: `Minthe keeps Tailwind's spacing as it is. One step is 4px, and half steps work too.

The steps primitives use most

${mdTable(["Class", "Use"], [
  ["gap-1", "4px, between parts of one control"],
  ["gap-1.5", "6px, between an icon and its label"],
  ["gap-2", "8px, between the children of a list row"],
  ["p-4", "16px, inside cards and dialogs"],
])}`,
  },
  {
    id: "sizes",
    label: "Sizes",
    markdown: `Rows come in a few heights. Buttons, fields, and menu rows line up because they share them.

${mdTable(["Class", "Use"], [
  ["h-7", "28px, small buttons and fields, control rows"],
  ["h-8", "32px, base buttons and fields, menu and list rows"],
  ["h-9", "36px, rows in an app shell"],
  ["size-4", "16px, the icon slot"],
  ["size-6", "24px, the smallest target, even for a small checkbox"],
])}`,
  },
  {
    id: "units",
    label: "Units",
    markdown: `Spacing and text are in rem, so the whole interface follows the browser font size. Pixels stay only for lines that should not grow: borders, \`--hairline\`, focus rings, shadows, and radius math.

\`\`\`tsx
<ul className="flex flex-col">
  <li className="flex items-center gap-2">
    <span>Label</span>
    <span>Value</span>
  </li>
</ul>
\`\`\`

${mdTable(["Class", "Use"], [
  ["gap-2", "One gap on the parent spaces the children of a row"],
  ["mt-* / ms-*", "Never margins on the children of a list row"],
])}`,
  },
]

const layoutSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview switches the main column between 1024px, 768px, and 576px inside a 1440px viewport.",
  },
  {
    id: "page-widths",
    label: "Page widths",
    markdown: `The main column comes in three widths. Put \`mx-auto w-full\` and one of them on the page wrapper. The Minthe docs shell uses a wider outer frame and a \`max-w-[720px]\` reading column inside it.

${mdTable(["Class", "Use"], [
  ["max-w-5xl", "1024px, the default page"],
  ["max-w-3xl", "768px, a single settings column"],
  ["max-w-xl", "576px, narrow pages such as notifications"],
])}`,
  },
  {
    id: "breakpoints",
    label: "Breakpoints",
    markdown: `Viewport breakpoints are the Tailwind defaults. Inside a component, use container queries.

${mdTable(["Name", "Use"], [
  ["sm / md / lg", "640px, 768px, and 1024px"],
  ["xl / 2xl", "1280px and 1536px"],
  ["@container", "Lets a part respond to its own width"],
  ["touch:", "Touch devices with no hover, where shortcut hints hide"],
])}`,
  },
  {
    id: "direction",
    label: "Direction",
    markdown: `Right-to-left (RTL) layout needs both the \`dir\` attribute and the provider. Base UI reads direction from \`DirectionProvider\`, not from the DOM. Without it, menus, selects, and drawers open on the wrong side and arrow keys run backward.

\`\`\`tsx
<html dir="rtl">
  <DirectionProvider direction="rtl">
\`\`\`

${mdTable(["Class", "Use"], [
  ["ps-* / me-* / text-start", "Logical utilities, which flip by themselves"],
  ["rtl: / ltr:", "For the rare part that must not flip"],
  ["rtl:rotate-180", "Arrows and chevrons you add yourself, which do not flip by themselves"],
])}`,
  },
]

const cursorSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview toggles the interactive cursor between default and pointer on a button and a link.",
  },
  {
    id: "which-cursor",
    label: "Which cursor",
    markdown: `Controls keep the arrow, as in a native app. Only links show the hand.

${mdTable(["Class", "Use"], [
  ["cursor-default / cursor-interactive", "Buttons, tabs, switches, checkboxes, and menu items"],
  ["cursor-pointer", "Links only, including a Button or menu item rendered as a link"],
  ["cursor-not-allowed", "Disabled and loading parts"],
  ["cursor-text", "Text fields and their addons"],
  ["cursor-scrub", "The drag area of a number input"],
])}`,
  },
  {
    id: "web-pointers",
    label: "Web pointers",
    markdown: `Prefer the hand on every control? Add one base rule in your own stylesheet. Disabled parts and links keep their cursors.

\`\`\`css
@layer base {
  button:not(:disabled),
  [role="button"]:not([aria-disabled="true"]) {
    cursor: pointer;
  }
}
\`\`\`

Minthe components accept \`cursor-*\` in \`className\`, so a wrapper or one control can opt into the hand without restyling anything else.`,
  },
]

const hoverSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview switches a button between secondary, primary, brand, and ghost so you can compare hover states.",
  },
  {
    id: "two-kinds",
    label: "Two kinds",
    markdown: `A filled part mixes a little ink into its own color. A transparent part gets a flat overlay.

Mix into the fill

${mdTable(["Class", "Use"], [
  ["hover:bg-card-hover", "Cards and fields, 2%"],
  ["hover:bg-secondary-hover", "Secondary buttons, 5%"],
  ["hover:bg-primary-hover", "Primary fill, 8%"],
  ["hover:bg-brand/90", "Brand fill, 10%"],
])}

Flat overlay

${mdTable(["Class", "Use"], [
  ["hover:bg-accent", "Ghost buttons and list rows, 2% in light and 8% in dark"],
  ["hover:text-foreground", "Raises muted text on hover"],
])}`,
  },
  {
    id: "guard-every-hover",
    label: "Guard every hover",
    markdown: `A hover must not fire on a disabled part. Put the guard in front of every hover class.

\`\`\`tsx
not-data-disabled:not-aria-busy:hover:bg-accent
\`\`\`

${mdTable(["Variant", "Use"], [
  ["not-data-disabled:", "Required on every hover"],
  ["not-aria-busy:", "Also for parts that load"],
  ["not-data-active:", "Also for parts that can be selected"],
])}`,
  },
  {
    id: "timing",
    label: "Timing",
    markdown: `Hover starts at once. Only tooltips have an open delay.

${mdTable(["Time", "Use"], [
  ["0ms", "Button fills change instantly"],
  ["150ms", "Other color changes, and the tooltip delay"],
  ["400ms", "After one tooltip closes, the next opens with no delay within this window"],
])}`,
  },
]

const motionSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview replays a dialog, side sheet, or height transition with its curve and duration.",
  },
  {
    id: "curves",
    label: "Curves",
    markdown: `Three curves cover almost everything. All of them start fast and settle slowly.

${mdTable(["Curve", "Use"], [
  ["cubic-bezier(0.22, 1, 0.36, 1)", "Dialogs, segmented tabs, the segmented control, and toasts"],
  ["cubic-bezier(0.32, 0.72, 0, 1)", "Drawers and bottom sheets"],
  ["cubic-bezier(0.165, 0.84, 0.44, 1)", "Accordions, collapsibles, and other height changes"],
])}`,
  },
  {
    id: "durations",
    label: "Durations",
    markdown: `Minthe has no duration tokens. These values recur across the components.

${mdTable(["Duration", "Use"], [
  ["150ms ease-out", "Color and state changes, underline tabs, and most exits"],
  ["200ms", "Height changes"],
  ["250ms", "Dialogs, segmented tabs, and the segmented control"],
  ["400ms", "The toast stack, and a side drawer opening"],
  ["450ms", "A bottom sheet"],
])}`,
  },
  {
    id: "what-stays-still",
    label: "What stays still",
    markdown: `Menus, selects, and tooltips open with no animation on desktop. Button fills change instantly.

${mdTable(["Variant", "Use"], [
  ["max-sm:", "A menu animates only as a bottom sheet"],
  ["data-[starting-style]: / data-[ending-style]:", "Enter and exit states, set by Base UI"],
])}`,
  },
  {
    id: "reduced-motion",
    label: "Reduced motion",
    markdown: `Every transition in Minthe turns off when the system asks for less motion. The spinner slows down instead of stopping, because a frozen spinner reads as a hung page. The skeleton shimmer stops. The toast countdown bar keeps running, so the toast still shows when it will close.

\`\`\`tsx
animate-spin motion-reduce:animate-[spin_3s_linear_infinite]
\`\`\``,
  },
]

const focusSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview toggles a rest and focus state on a button, a ghost action, and a field; the live controls show the ring on keyboard focus.",
  },
  {
    id: "the-ring",
    label: "The ring",
    markdown: `A 1px brand line sits inside a 2px halo. On a raised control it replaces the hairline, so the part keeps its lift.

${mdTable(["Name", "Use"], [
  ["--shadow-part-focus-ring", "The 1px line, in the ring color"],
  ["--shadow-part-focus-halo", "The 2px halo around the line"],
  ["shadow-focus-ring", "Flat parts such as links and ghost buttons"],
  ["shadow-weak-focus", "Raised controls such as buttons and fields"],
])}`,
  },
  {
    id: "when-it-shows",
    label: "When it shows",
    markdown: `Buttons, tabs, switches, and links show the ring only for keyboard focus. Text fields show it on any focus, because typing goes there.

${mdTable(["Variant", "Use"], [
  ["focus-visible:", "Buttons, tabs, switches, and links"],
  ["focus:", "Text fields"],
  ["aria-invalid:", "Invalid fields keep a destructive ring, focused or not"],
])}`,
  },
  {
    id: "outline",
    label: "Outline",
    markdown: `Hide the outline without removing it. \`outline-hidden\` sets a transparent 2px outline, and high contrast mode paints it in a visible color.

${mdTable(["Class", "Use"], [
  ["outline-hidden", "Hides the outline but keeps it for high contrast mode"],
  ["outline-none", "Removes it for everyone, high contrast mode included"],
])}`,
  },
]

const iconsSections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview shows an icon with a label, an icon with a secondary action, and an icon-only button with an accessible name.",
  },
  {
    id: "the-set",
    label: "The set",
    markdown: `Minthe does not export an icon set. Components accept any \`currentColor\` SVG, and the docs and built-in glyphs use \`lucide-react\`. Stay on one set so stroke weights match within a row.

${mdTable(["Name", "Use"], [
  ["lucide-react", "The icon set used by Minthe components and docs examples"],
  ["@central-icons-react/round-outlined-radius-2-stroke-2", "Optional alternative; stay on one set per row"],
  ["inline SVG", "Any currentColor SVG sized and colored by the host slot"],
])}`,
  },
  {
    id: "slots",
    label: "Slots",
    markdown: `Components size and color the icons you pass. Inside a slot, add no classes.

${mdTable(["Prop", "Use"], [
  ["Button children, Link iconLeft / iconRight", "16px, sized by the host slot"],
  ["Badge children", "12px, sized by the badge"],
  ["CardHeader icon", "16px inside the icon tile"],
  ["Alert variant icon", "16px, built in; pass your own SVG as the first child to replace it"],
  ["Menu, Select, Combobox rows", "16px, with an 8px gap to the label"],
])}`,
  },
  {
    id: "color",
    label: "Color",
    markdown: `Outside a slot, size the icon with \`size-4\` and color it with an icon token.

${mdTable(["Class", "Use"], [
  ["text-icon", "Icons that carry meaning"],
  ["text-icon-muted", "Quiet icons next to a label"],
  ["text-icon-subtle", "Decorative only"],
])}`,
  },
  {
    id: "meaning",
    label: "Meaning",
    markdown: `Lucide icons render \`aria-hidden="true"\` by default. Name the control, not the icon.

\`\`\`tsx
<Button aria-label="Settings" variant="ghost" size="base" shape="square">
  <Settings />
</Button>
\`\`\`

${mdTable(["Name", "Use"], [
  ["aria-label", "Required on an icon-only button and checked by the minthe/icon-button-needs-label rule"],
  ["rtl:rotate-180", "Arrows and chevrons on right-to-left (RTL) pages"],
])}

For keyboard glyphs use \`Kbd\`, not arrow or command icons placed inline. A standalone meaningful icon takes \`aria-hidden="false"\` and \`role="img"\` with a label.`,
  },
]

const accessibilitySections: DetailSection[] = [
  {
    id: "preview",
    label: "Preview",
    markdown:
      "The preview toggles the visible hit-area outline around a checkbox that draws smaller than its 24px target.",
  },
  {
    id: "built-in",
    label: "Built in",
    markdown: `Interactive components are built on Base UI, so keyboard, focus, and screen reader behavior come with them. Minthe adds the visual side.

${mdTable(["Name", "What it does"], [
  ["4.5:1 / 3:1", "Contrast targets for text, and for icons and rings, in both themes. createTheme solves a brand theme to meet them."],
  ["24px", "The smallest target size. A hit area pads parts that draw smaller."],
  ["rem", "Text and spacing scale with the browser font size."],
  ["320×256", "In a window this small, dialogs and popups scroll inside, so their actions stay on screen."],
  ["forced-colors:", "High contrast mode gets borders and outlines where shadows and fills disappear."],
])}`,
  },
  {
    id: "tests",
    label: "Tests",
    markdown: `Every component example is checked with axe against WCAG 2.0 A through 2.2 AA, plus axe's best practices, in light and dark mode. A violation fails the check. The docs smoke suite repeats the scan on component pages.

${mdTable(["Name", "What it does"], [
  ["wcag2a / wcag2aa", "The axe rule tags run by the Playwright checks"],
  ["serious / critical", "Violation impact levels that fail a test"],
  ["docs-smoke / parity", "The Playwright projects that scan docs pages and parity routes"],
  ["vitest", "Component interaction tests for keyboard, focus, and state"],
])}`,
  },
  {
    id: "lint",
    label: "Lint",
    markdown: `The \`@minthe/eslint-plugin\` preset catches mistakes a screen reader or a keyboard user would hit.

\`\`\`ts
import minthe from "@minthe/eslint-plugin"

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
]
\`\`\`

${mdTable(["Rule", "What it catches"], agentLintRulesMarkdownRows())}`,
  },
  {
    id: "patterns",
    label: "Patterns",
    markdown: `You still add these yourself.

${mdTable(["Name", "Use"], [
  ["aria-pressed", "Toggles, with a label that does not change with the state"],
  ["aria-busy", "Your own loading parts, with a polite live region. Button and Alert.Action announce their own loading."],
  ["aria-label", "Tooltip text on the trigger, since screen readers and touch never show a default tooltip"],
  ["aria-keyshortcuts", "Shortcuts, since the key hints are decorative"],
])}`,
  },
]

function agentLintRulesMarkdownRows(): string[][] {
  return [
    ["minthe/no-restyle", "A class the part does not accept (the message names the classes it does accept)"],
    ["minthe/icon-button-needs-label", "An icon-only Button without aria-label or aria-labelledby"],
    ["minthe/no-onclick-navigation", "A Button whose onClick only navigates, which should render as a link"],
    ["minthe/no-loading-and-disabled", "loading and disabled on the same Button, or fed by the same flag"],
    ["minthe/no-list-child-spacing", "A margin on a child of a Menu, Context menu, Select, or Combobox row or trigger, which breaks the columns"],
  ]
}

function makeFoundationDoc({
  slug,
  title,
  description,
  details,
  content,
}: {
  slug: string
  title: string
  description: string
  details: DetailSection[]
  content: ReactNode
}): FoundationDoc {
  return {
    slug,
    title,
    description,
    sections: [
      { id: "overview", label: "Overview" },
      ...details.map((section) => ({ id: section.id, label: section.label })),
    ],
    content,
    markdown: `# ${title}\n\n${description}\n\n${detailMarkdown(details)}`,
  }
}

export const foundationDocs: FoundationDoc[] = [
  makeFoundationDoc({
    slug: "color",
    title: "Color",
    description: colorDescription,
    details: colorSections,
    content: <ColorFoundation />,
  }),
  makeFoundationDoc({
    slug: "typography",
    title: "Typography",
    description: typographyDescription,
    details: typographySections,
    content: <TypographyFoundation />,
  }),
  makeFoundationDoc({
    slug: "radius",
    title: "Radius",
    description: radiusDescription,
    details: radiusSections,
    content: <RadiusFoundation />,
  }),
  makeFoundationDoc({
    slug: "shadows",
    title: "Shadows",
    description: shadowsDescription,
    details: shadowsSections,
    content: <ShadowsFoundation />,
  }),
  makeFoundationDoc({
    slug: "spacing",
    title: "Spacing",
    description: spacingDescription,
    details: spacingSections,
    content: <SpacingFoundation />,
  }),
  makeFoundationDoc({
    slug: "layout",
    title: "Layout",
    description: layoutDescription,
    details: layoutSections,
    content: <LayoutFoundation />,
  }),
  makeFoundationDoc({
    slug: "cursor",
    title: "Cursor",
    description: cursorDescription,
    details: cursorSections,
    content: <CursorFoundation />,
  }),
  makeFoundationDoc({
    slug: "hover",
    title: "Hover",
    description: hoverDescription,
    details: hoverSections,
    content: <HoverFoundation />,
  }),
  makeFoundationDoc({
    slug: "motion",
    title: "Motion",
    description: motionDescription,
    details: motionSections,
    content: <MotionFoundation />,
  }),
  makeFoundationDoc({
    slug: "focus",
    title: "Focus",
    description: focusDescription,
    details: focusSections,
    content: <FocusFoundation />,
  }),
  makeFoundationDoc({
    slug: "icons",
    title: "Icons",
    description: iconsDescription,
    details: iconsSections,
    content: <IconsFoundation />,
  }),
  makeFoundationDoc({
    slug: "accessibility",
    title: "Accessibility",
    description: accessibilityDescription,
    details: accessibilitySections,
    content: <AccessibilityFoundation />,
  }),
]
