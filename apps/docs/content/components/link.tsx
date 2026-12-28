import { LinkPlayground } from "@/components/playgrounds/link"
import ProseExample from "@/components/examples/link/prose"
import SizesExample from "@/components/examples/link/sizes"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "link",
  title: "Link",
  description: "A 15px text link with a 1px underline and optional icons on either side. A type token in `className` resizes it, and the icons scale with the font (16px at 15px text).",
  group: "Components",
  playground: <LinkPlayground />,
  examples: [
    {
      id: "prose",
      title: "In text",
      description: "A link wraps with the text around it. External links take `target`, `rel`, and `iconRight`.",
      render: <ProseExample />,
      code: exampleSources["link/prose"],
    },
    {
      id: "sizes",
      title: "Matching the text size",
      description: "Outside Folium, a link does not inherit the paragraph size. Pass the same type token in `className`.",
      render: <SizesExample />,
      code: exampleSources["link/sizes"],
    },
  ],
  anatomy: "import { Link } from \"@minthe-ui/ui/link\";\n\n<Link href=\"https://example.com\" iconRight target=\"_blank\" rel=\"noreferrer\">\n  Docs\n</Link>\n\n<Link render={<a href=\"/settings\" />}>Settings</Link>",
  props: [
    {
      part: "Link",
      props: [
        {
          name: "href",
          type: "string",
          description: "Dropped from the DOM when `disabled`.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Removes `href`, ignores `render`, sets `role=\"link\"`, `aria-disabled`, `tabIndex={-1}`, drops `onClick`, fades to 50%.",
        },
        {
          name: "iconLeft, iconRight",
          type: "true | ReactNode",
          description: "`true` renders the built-in arrow-up-right; an `<svg>` replaces it. Sized to the font (`1.0667em`) and tinted `icon-main-weaker`.",
        },
        {
          name: "truncate",
          type: "boolean",
          default: "false",
          description: "One line with an end ellipsis; icons, underline, and focus ring stay unclipped. Fills at most its container and shrinks in a flex row.",
        },
        {
          name: "render",
          type: "ReactElement",
          description: "Usually `<NextLink href />`. Link clones it, merging props (classes joined, handlers chained, the element's props win). No callback form.",
        },
        {
          name: "className",
          type: "string",
          description: "Lands on the `<a>` or the rendered element.",
        },
      ],
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"link\"",
      description: "The anchor (and the cloned `render` element, and in a Table link cell). State: `data-disabled`.",
    },
    {
      name: "data-component-item=\"link-box\"",
      description: "The span that paints the focus ring.",
    },
    {
      name: "data-component-item=\"link-label\"",
      description: "Each underline span (up to three per link while wrapping).",
    },
    {
      name: "data-component-item=\"link-start-icon\" / \"link-end-icon\"",
      description: "The icon wrappers. Pair inner hooks with the anchor's state: `[data-component-item=\"link\"]:focus-visible [data-component-item=\"link-box\"]`.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Link",
        accepts: ["m-*", "order-*", "self-*", "col-*", "text-1*", "text-h*", "max-w-*", "min-w-0", "shrink-0", "break-*", "text-pretty", "text-balance"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "Icons are `aria-hidden` and add no text, so the accessible name and copied text are the label. Meaning carried only by an icon (the external arrow) belongs in the label or an `aria-label`. `disabled` leaves the tab order.",
  ],
  gotchas: [
    "Alias the router link: `import NextLink from \"next/link\"`, then `render={<NextLink href=\"…\" />}`. The `href` belongs to the render element.",
    "`disabled` ignores `render`: it falls back to a plain `<a>` without `href`, and the render element's props (`className`, `data-*`, prefetch) are dropped.",
    "External links get no automatic `target`, `rel`, or icon: pass `target=\"_blank\" rel=\"noreferrer\" iconRight` every time. Without the arrow it reads as in-app navigation.",
    "Do not size or color a custom icon. Never use a text glyph (`→`, `↗`) as the icon. Link sizes only `<svg>`s in the icon slots; one inside the label keeps its own size.",
    "As `TooltipTrigger render={<Link … />}`, the link keeps its icons and its `link` hook.",
    "Add no `cursor-*`: `a[href]` already has the pointer.",
    "No period right after a link: it hangs off the underline and reads as part of the label. End the sentence before the link or put the link mid-sentence.",
    "`iconLeft`/`iconRight` swap sides under `dir=\"rtl\"`; a directional icon still needs `rtl:rotate-180`.",
    "Outside `.folium`, a link does not inherit the paragraph's size: in `text-13-regular` copy or a heading, pass the same token in `className`, or it renders at 15/24. Inside `.folium` it takes the parent font and ignores the token.",
    "It is `inline` and wraps like text (`overflow-wrap: anywhere`), so add no `wrap-*` classes. In a flex or grid parent it becomes a block of the line height and needs no wrapper.",
    "Keep the edges of the label plain text. The icon glues to the edge character, a string, or an element with text at its edge; inline `<code>`, `<kbd>`, `<img>`, or `<svg>` glue whole. A component at the edge cannot be split, and Safari may drop the end icon to its own line at narrow widths.",
    "An `sr-only` span at the label edge stays outside the underline and is read after the label. In running text prefer visible words: Chrome and Safari end a triple-click selection at an `sr-only` span.",
    "With `truncate`, a wrapper between the flex row and the link needs `min-w-0`. A truncated link cannot wrap, so in running text it moves to its own line when too wide.",
    "Inside an Alert, the link takes the variant's colors (label, underline, icon) on its own; add no `text-*`.",
  ],
  patterns: [
    {
      title: "External link in running text",
      description: "Pass `target`, `rel`, and `iconRight` explicitly for external links.",
      code: "<p className=\"text-15-regular text-text-main-base\">\n  Read the{\" \"}\n  <Link href=\"https://example.com/docs\" iconRight rel=\"noreferrer\" target=\"_blank\">\n    docs\n  </Link>{\" \"}\n  before you deploy\n</p>",
    },
    {
      title: "Router link with a custom leading icon",
      description: "Pass a router link through `render`; the `href` belongs to the render element.",
      code: "<Link iconLeft={<ArrowLeft />} render={<NextLink href=\"/projects\" />}>\n  All projects\n</Link>",
    },
    {
      title: "Truncated link in a row",
      description: "Use the `truncate` prop and add `min-w-0` to a wrapper between a flex row and the link.",
      code: "<div className=\"flex min-w-0 items-center gap-2\">\n  <Branch className=\"size-4 shrink-0 text-icon-main-weak\" />\n  <Link href={repoUrl} iconRight rel=\"noreferrer\" target=\"_blank\" truncate>\n    {branch}\n  </Link>\n</div>",
    },
    {
      title: "Link in 13px copy or a heading",
      description: "Outside `.folium` a link does not inherit the paragraph size; pass the same type token in `className`.",
      code: "<p className=\"text-13-regular text-text-main-base\">\n  Read the <Link className=\"text-13-regular\" href=\"/guide\">guide</Link> first.\n</p>\n<h3 className=\"text-h3 text-text-main-strong\">\n  Billing <Link className=\"text-h3\" href=\"/billing\">settings</Link>\n</h3>",
    },
  ],
})
