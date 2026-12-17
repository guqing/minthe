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
  "Spacing is the Tailwind CSS 4px step. A few sizes repeat everywhere, so parts line up."
const layoutDescription =
  "Three page widths, the Tailwind CSS breakpoints, and logical properties, so every page also works right to left."
const cursorDescription =
  "Controls show the platform arrow and links show the hand. One variable switches controls to the hand."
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
    id: "surfaces",
    label: "Surfaces",
    markdown: `A field sits one step above its ground, the surface behind it. If a field and its ground match, move the ground down, not the field.

${mdTable(
  ["Class", "Use"],
  [
    ["bg-surface-main-surface-sunken-2", "The deepest well: frames around code, images, and video"],
    ["bg-surface-main-surface-sunken-1", "Wells, tracks, and disabled fields"],
    ["bg-surface-main-surface-0", "The page"],
    ["bg-surface-main-surface-1", "Cards, and fields on the page"],
    ["bg-surface-main-surface-2", "Fields on a card and secondary buttons"],
    ["bg-surface-main-surface-3", "Tooltips and toasts"],
    ["bg-surface-main-inverse", "Primary buttons"],
  ]
)}`,
  },
  {
    id: "text-and-icons",
    label: "Text and icons",
    markdown: `Text on surfaces uses three inks, from weak to strong, plus one ink for each solid fill. Icons have their own ladder, so never put a text token on an icon or an icon token on text.

Text

${mdTable(["Class", "Use"], [
  ["text-text-main-strong", "Headings and values"],
  ["text-text-main-base", "Body copy"],
  ["text-text-main-weak", "Meta, hints, and captions"],
  ["text-text-main-on-brand", "Text on a brand fill"],
  ["text-text-main-on-inverse", "Text on an inverse fill"],
])}

Icons

${mdTable(["Class", "Use"], [
  ["text-icon-main-base", "Icons that carry meaning"],
  ["text-icon-main-weak", "Quiet icons next to a label"],
  ["text-icon-main-weaker", "Decorative icons only"],
])}`,
  },
  {
    id: "strokes",
    label: "Strokes",
    markdown: `Four strokes run from barely visible to full ink. Most rules use \`base\`.

${mdTable(["Class", "Use"], [
  ["border-stroke-main-weak", "Nearly invisible, decorative only"],
  ["border-stroke-main-base", "Dividers and table rules"],
  ["border-stroke-main-strong", "Link underlines"],
  ["border-stroke-main-stronger", "The active tab indicator"],
])}`,
  },
  {
    id: "brand-and-alerts",
    label: "Brand and alerts",
    markdown: `The brand shows up as a fill, as the focus ring, and as the text of a selected item. Each alert kind has its own tint, line, icon, and text.

${mdTable(["Class", "Use"], [
  ["bg-surface-brand-base", "Brand buttons and checked controls"],
  ["shadow-focus-ring", "The focus ring: a 1px stroke-brand-focus line inside a 2px halo"],
])}

### Alerts

One set per kind: \`destructive\`, \`success\`, \`warning\`, and \`info\`.

${mdTable(["Class", "Use"], [
  ["bg-surface-alert-*", "The tint behind the message"],
  ["text-text-alert-*", "The message"],
  ["text-icon-alert-*", "The icon"],
  ["border-stroke-alert-*", "The hairline around the tint"],
])}`,
  },
  {
    id: "scales",
    label: "Scales",
    markdown: `Under every token sits a step of a scale. Each scale has 12 solid steps, such as \`gray-1\` to \`gray-12\`, and a step number does the same job in every hue. The brand and color scales also have 12 alpha steps. The default brand scale is Minthe green.

### Other hues

The same 12 steps exist for \`red\`, \`orange\`, \`green\`, \`teal\`, \`sky\`, \`blue\`, \`violet\`, \`plum\`, and \`crimson\`, plus \`white-a1\` to \`white-a16\` and \`black-a1\` to \`black-a16\`.`,
  },
  {
    id: "your-brand",
    label: "Your brand",
    markdown: `Pass one color to \`createTheme\` and load the CSS that \`themeToCss\` returns. The brand fill keeps your exact color. The text on a brand fill and the focus ring are adjusted until they reach 4.5:1 and 3:1 against the Minthe surfaces.

\`\`\`tsx
import { createTheme, themeToCss } from "@minthe/theme/theming";

const css = themeToCss(createTheme({ brand: { light: "#3e63dd" } }));

// then, on the html element
<html data-minthe-theme>
\`\`\`

### Text selection

\`createTheme\` also derives \`--selection\`, a tint of the brand mixed into the page. \`theme.css\` applies it in \`::selection\` with \`--text-selection\`, and exposes the \`bg-selection\` and \`text-selection\` utilities.

The generated selection text keeps its contrast on the tint. The theme does not retune the \`text-main-*\`, \`icon-main-*\`, or \`stroke-main-*\` ladders. To change the colors for part of a page, set \`--selection\` and \`--text-selection\` on that element.`,
  },
]

const typographySections: DetailSection[] = [
  {
    id: "scale",
    label: "Scale",
    markdown: `The scale has 12 classes. Sizes and line heights are in rem, so text follows the browser font size. The numbers below are pixels at the default 16px root.

Headings

${mdTable(["Class", "Use", "Size/line, weight"], [
  ["text-h1", "Page title", "32/44 600"],
  ["text-h2", "Section heading", "24/32 600"],
  ["text-h3", "Group heading", "18/28 600"],
  ["text-h4", "Small heading", "16/24 600"],
])}

Body and interface

${mdTable(["Class", "Use", "Size/line, weight"], [
  ["text-15-bold", "Dialog titles and strong body", "15/24 500"],
  ["text-15-regular", "Body copy in docs and dialogs", "15/24 400"],
  ["text-14-bold", "Buttons, tab labels, and table cells", "14/20 500"],
  ["text-14-regular", "The default text of an app", "14/20 400"],
  ["text-13-bold", "Field labels, badges, and group labels", "13/20 500"],
  ["text-13-regular", "Hints, captions, and meta", "13/20 400"],
])}

Code

${mdTable(["Class", "Sample", "Size/line, weight"], [
  ["text-14-mono", "const css = themeToCss(theme)", "14/20 500"],
  ["text-13-mono", "bg-surface-main-surface-1", "13/20 500"],
])}`,
  },
  {
    id: "fonts",
    label: "Fonts",
    markdown: `Inter sets all text except code, which uses Paper Mono. Minthe ships no font files, so your app loads them and sets two variables.

${mdTable(["Variable", "Use"], [
  ["--font-inter", "The sans face, behind font-sans"],
  ["--font-paper-mono", "The mono face, behind font-mono"],
])}

### Load them

With \`next/font\`, set both variables on \`<html>\`.

\`\`\`tsx
import localFont from "next/font/local";

const inter = localFont({
  src: "./InterVariable.woff2", variable: "--font-inter", weight: "100 900",
});
const mono = localFont({
  src: "./PaperMono.woff2", variable: "--font-paper-mono", weight: "100 800",
  adjustFontFallback: false,
});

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
    markdown: `For docs and posts, keep paragraphs in a \`max-w-prose\` measure and use \`text-15-regular\`. This site wraps documentation copy in a \`folium\` column that styles bare headings, paragraphs, lists, and code. That stylesheet belongs to the docs, not to \`@minthe/theme\`.

${mdTable(["Class", "Use"], [
  ["folium", "The docs reading column on this site"],
  ["not-folium", "Takes a block back out of the reading column"],
])}`,
  },
]

const radiusSections: DetailSection[] = [
  {
    id: "scale",
    label: "Scale",
    markdown: `Every radius comes from one input, \`--mint-border-radius\`, which takes values from 0 to 100px and defaults to 6px. With the default, each class is the pixel value in its name. Pick the class by role, not by the pixels you want today: the same \`rounded-6\` is square in a square theme and a pill in a round one.

Controls and small parts

${mdTable(["Class", "Use"], [
  ["rounded-6", "Buttons, fields, selects, and segmented controls"],
  ["rounded-4", "Badges, segments, tree rows, and other parts up to 24px tall"],
  ["rounded-2 rounded-3", "Small parts in menus, avatars, and switches"],
  ["rounded-check", "Checkboxes, never past 5px, so a box never reads as a radio"],
  ["rounded-kbd", "Keyboard keys, sized with their font"],
])}`,
  },
  {
    id: "boxes",
    label: "Boxes",
    markdown: `Larger surfaces use box radii. They follow the same input but stop growing, so a big card never turns into a pill. Anything taller than about 40px, or with a height that can grow, takes a box class.

${mdTable(["Class", "Use"], [
  ["rounded-box-4", "Skeletons, tabs, and accordion parts, up to 14px"],
  ["rounded-box-6", "Popovers, menus, tooltips, alerts, and textareas, up to 16px"],
  ["rounded-box-8", "Dialogs, cards, toasts, and code blocks, up to 24px"],
  ["rounded-box-10", "Drawers, tables, frames, and media, up to 28px"],
])}`,
  },
  {
    id: "how-it-scales",
    label: "How it scales",
    markdown: `Above 6px every radius moves by the same amount as the input. Below 6px they shrink together, so 0 makes everything square.

${mdTable(
  ["Input", "0px", "4px", "6px", "12px", "24px"],
  [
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
  ]
)}`,
  },
  {
    id: "nesting",
    label: "Nesting",
    markdown: `A box inside a box takes a smaller radius, so the corners stay parallel. Read the parent's radius from its \`--corner-*\` variable and subtract the inset.

${mdTable(["Class", "Use"], [
  ["rounded-(--corner-box-8-inset)", "A panel inside a rounded-box-8 p-1 shell, 6px at the default"],
  ["rounded-(--corner-box-8-inset-item)", "Rows inside that panel, 4px at the default"],
  ["rounded-[calc(var(--corner-box-8)-4px)]", "Any other child inset by 4px, the one arbitrary radius allowed"],
])}`,
  },
  {
    id: "change-it",
    label: "Change it",
    markdown: `Set the input once on the root. To scope it to part of a page, put the variable and \`data-mentha-radius\` on the same element.

\`\`\`tsx
<html style={{ "--mint-border-radius": "8px" }}>
  <section data-mentha-radius style={{ "--mint-border-radius": "0px" }}>
\`\`\`

${mdTable(["Name", "Use"], [
  ["data-mentha-radius", "Without it, a wrapper ignores the variable"],
  ["Portal", "Popups render on <body>, so they keep the root radius unless their portal container sits inside the scoped element"],
])}`,
  },
]

const shadowsSections: DetailSection[] = [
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
  ["--shadow-part-layer-2 -3 -4", "Softer layers farther out"],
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
    markdown: `Rings are box shadows, so they take no space. They are one device pixel wide on a 2× screen, and \`--hairline\` keeps them at one device pixel at any zoom.

\`\`\`tsx
<div className="relative shadow-weak-no-inset after:absolute after:inset-0 after:rounded-box-8 after:shadow-(--shadow-part-inset)">
\`\`\`

${mdTable(["Name", "Use"], [
  ["--hairline", "0.5px, and 0.34375px on 3× screens; the docs shell snaps it to a device pixel"],
  ["after:", "Move the inner edge here when children have their own fill"],
])}`,
  },
]

const spacingSections: DetailSection[] = [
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
  ["24px", "The smallest target, even for a 15px checkbox"],
])}`,
  },
  {
    id: "units",
    label: "Units",
    markdown: `Spacing and text are in rem, so the whole interface follows the browser font size. Pixels stay only for lines that should not grow: borders, \`--hairline\`, focus rings, shadows, and the radius math.

\`\`\`tsx
<ul className="flex flex-col">
  <li className="flex items-center gap-2">
\`\`\`

${mdTable(["Class", "Use"], [
  ["gap-2", "One gap on the parent spaces the children of a row"],
  ["mt-* ms-*", "Never margins on the children of a list row"],
])}`,
  },
]

const layoutSections: DetailSection[] = [
  {
    id: "page-widths",
    label: "Page widths",
    markdown: `The main column comes in three widths. Put \`mx-auto w-full\` and one of them on the page wrapper.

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
  ["sm md lg", "640px, 768px, and 1024px"],
  ["xl 2xl", "1280px and 1536px"],
  ["@container", "Lets a part respond to its own width"],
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
  ["ps-* me-* text-start", "Logical utilities, which flip by themselves"],
  ["rtl: ltr:", "For the rare part that must not flip"],
  ["rtl:rotate-180", "Arrows and chevrons you add yourself, which do not flip by themselves"],
])}`,
  },
]

const cursorSections: DetailSection[] = [
  {
    id: "which-cursor",
    label: "Which cursor",
    markdown: `Controls keep the arrow, as in a native app. Only links show the hand. The theme ships a \`cursor-interactive\` utility, which reads \`--cursor-interactive\`.

${mdTable(["Class", "Use"], [
  ["cursor-interactive", "The opt-in utility for buttons, tabs, switches, checkboxes, and menu items"],
  ["cursor-pointer", "Links only, including a Button or menu item rendered as a link"],
  ["cursor-not-allowed", "Disabled and loading parts"],
  ["cursor-text", "Text fields and their addons"],
  ["cursor-scrub", "The drag area of a number input"],
])}`,
  },
  {
    id: "web-pointers",
    label: "Web pointers",
    markdown: `Prefer the hand on every control? Set one variable and add \`cursor-interactive\` to the controls. Disabled parts and links keep their cursors.

\`\`\`css
:root {
  --cursor-interactive: pointer;
}
\`\`\`

Minthe components accept \`cursor-*\` utilities in \`className\`, so a wrapper or one control can opt in without restyling anything else.`,
  },
]

const hoverSections: DetailSection[] = [
  {
    id: "two-kinds",
    label: "Two kinds",
    markdown: `A filled part mixes a little ink into its own color. A transparent part gets a flat overlay.

Mix into the fill

${mdTable(["Class", "Use"], [
  ["bg-hover-base-*", "Secondary buttons and fields, 2%"],
  ["bg-hover-base-strong-*", "4%"],
  ["bg-hover-inverse-weak-*", "Primary and brand fills, 8%"],
  ["bg-hover-inverse-*", "32%"],
])}

Flat overlay

${mdTable(["Class", "Use"], [
  ["bg-surface-hover-base", "Ghost buttons and list rows, 2%"],
  ["bg-surface-hover-base-strong", "A stronger overlay, 5% in light and 4% in dark"],
])}`,
  },
  {
    id: "guard-every-hover",
    label: "Guard every hover",
    markdown: `A hover must not fire on a disabled part. Put the guard in front of every hover class.

\`\`\`tsx
not-data-disabled:not-aria-busy:hover:bg-surface-hover-base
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
    id: "curves",
    label: "Curves",
    markdown: `Three curves cover everything that moves. Components use Tailwind's default timing function unless they set one.

${mdTable(["Curve", "Use"], [
  ["cubic-bezier(0,0,0.2,1)", "Toasts, drawers, and accordion or collapsible height changes"],
  ["cubic-bezier(0.4,0,0.2,1)", "Buttons, fields, switches, and other color and transform transitions"],
  ["linear", "Spinner rotation and the skeleton pulse"],
])}`,
  },
  {
    id: "durations",
    label: "Durations",
    markdown: `Minthe has no duration tokens. These values are set by the components.

${mdTable(["Duration", "Use"], [
  ["100ms", "Dialog and alert dialog backdrops"],
  ["150ms", "Buttons, fields, switches, checkboxes, and other color changes"],
  ["200ms", "Toasts, drawer backdrops, accordion and collapsible height, and disclosure icons"],
  ["300ms", "The drawer slide"],
  ["2s", "The skeleton pulse, Tailwind's animate-pulse"],
])}`,
  },
  {
    id: "what-stays-still",
    label: "What stays still",
    markdown: `Menus, selects, popovers, and tooltips swap instantly. Dialog content has no enter animation; only its backdrop fades.

${mdTable(["Variant", "Use"], [
  ["Button", "Its fill changes over 150ms with Tailwind's default easing"],
  ["Dialog", "The backdrop fades for 100ms; the panel appears at once"],
  ["Toast", "Slides and fades for 200ms ease-out"],
])}`,
  },
  {
    id: "reduced-motion",
    label: "Reduced motion",
    markdown: `Minthe does not ship a reduced-motion mode yet. Skeletons keep pulsing, spinners keep spinning, and toasts and drawers keep their transitions when the system asks for less motion. The docs shell turns off its own transitions, but the component library does not.

If your app must respect the setting, add the overrides yourself and replace a spinner with static text when the wait is long.

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  [data-slot="skeleton"] { animation: none; }
  [data-slot="spinner"] { animation: none; }
}
\`\`\`

Disable the skeleton and spinner animations at minimum. The toast and drawer still announce their state through text, so their transitions are safe to leave on.`,
  },
]

const focusSections: DetailSection[] = [
  {
    id: "the-ring",
    label: "The ring",
    markdown: `A 1px brand line sits inside a 2px halo. On a raised control it replaces the hairline, so the part keeps its lift.

${mdTable(["Name", "Use"], [
  ["--shadow-part-focus-ring", "The 1px line, in stroke-brand-focus"],
  ["--shadow-part-select-ring", "The 2px halo, in stroke-brand-base"],
  ["shadow-focus-ring", "The ring alone, used by every component on focus"],
  ["shadow-weak-focus", "The ring plus the weak lift; the color picker uses it for a selected swatch"],
])}`,
  },
  {
    id: "when-it-shows",
    label: "When it shows",
    markdown: `Components show the ring for keyboard focus. Inputs and selects follow the same rule; add a plain \`focus:\` class only when a field should also show the ring after a click.

${mdTable(["Variant", "Use"], [
  ["focus-visible:", "Buttons, tabs, switches, links, inputs, and selects"],
  ["focus:", "Add it yourself when pointer focus should show the ring too"],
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
    id: "the-set",
    label: "The set",
    markdown: `Minthe does not export an icon set. Components accept any \`currentColor\` SVG, and these docs use \`lucide-react\`. Stay on one set so stroke weights match within a row.

${mdTable(["Name", "Use"], [
  ["lucide-react", "The icon set used by the docs and examples"],
  ["inline SVG", "Any currentColor SVG, sized and colored by its slot"],
])}`,
  },
  {
    id: "slots",
    label: "Slots",
    markdown: `Components size and color the icons you pass. Inside a slot, add no classes.

${mdTable(["Prop", "Use"], [
  ["Button children, SegmentedControl.Item children", "16px, sized by the host slot"],
  ["Badge children", "12px, sized by the badge"],
  ["Menu, Select, Combobox rows", "16px, with an 8px gap to the label"],
  ["Alert first SVG child", "16px, sized by the alert"],
])}`,
  },
  {
    id: "color",
    label: "Color",
    markdown: `Outside a slot, size the icon with \`size-4\` and color it with an icon token.

${mdTable(["Class", "Use"], [
  ["text-icon-main-base", "Icons that carry meaning"],
  ["text-icon-main-weak", "Quiet icons next to a label"],
  ["text-icon-main-weaker", "Decorative only"],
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
    id: "built-in",
    label: "Built in",
    markdown: `Interactive components are built on Base UI, so keyboard, focus, and screen reader behavior come with them. Minthe adds the visual side.

${mdTable(["Name", "What it does"], [
  ["4.5:1 / 3:1", "Contrast targets for text, and for icons and rings. createTheme solves the brand foreground and the focus ring to meet them."],
  ["24px", "The smallest target size. A hit area pads parts that draw smaller."],
  ["rem", "Text and spacing scale with the browser font size."],
  ["forced-colors:", "High contrast mode gets borders and outlines where shadows and fills disappear."],
])}`,
  },
  {
    id: "tests",
    label: "Tests",
    markdown: `The Playwright suite runs axe with the WCAG 2.0 A and AA rule tags. It scans the parity routes in light mode, the editor in dark mode, and the Button and Select docs pages. Only serious and critical violations fail a test. The component tests cover keyboard, focus, and state in Vitest.

${mdTable(["Name", "What it does"], [
  ["wcag2a / wcag2aa", "The axe rule tags the Playwright checks run"],
  ["serious / critical", "Violation impact levels that fail a test"],
  ["parity / docs-smoke", "The Playwright specs that scan the parity routes and the two docs pages"],
  ["vitest", "Component interaction tests for keyboard, focus, and state"],
])}`,
  },
  {
    id: "lint",
    label: "Lint",
    markdown: `The \`@minthe/eslint-plugin\` rules catch mistakes a screen reader or a keyboard user would hit.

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

${mdTable(["Rule", "What it catches"], [
  ["minthe/no-restyle", "A visual class the part does not accept (the message names the classes it does accept)"],
  ["minthe/icon-button-needs-label", "An icon-only Button without aria-label or aria-labelledby"],
  ["minthe/no-onclick-navigation", "A Button whose onClick only navigates, which should render as a link"],
  ["minthe/no-loading-and-disabled", "loading and disabled on the same Button, or fed by the same flag"],
  ["minthe/no-list-child-spacing", "A margin on a child of a Menu, Context menu, Select, or Combobox row or trigger, which breaks the columns"],
])}`,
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
