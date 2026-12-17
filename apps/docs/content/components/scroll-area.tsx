import { ScrollAreaPlayground } from "@/components/playgrounds/scroll-area"
import { ScrollAreaHorizontalDemo } from "@/components/examples/scroll-area/horizontal"
import { ScrollAreaBothAxesDemo } from "@/components/examples/scroll-area/both-axes"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "scroll-area",
  title: "Scroll area",
  description:
    "A Base UI scroll area with the Mentha scrollbar: the native bar is hidden, and a thin rounded thumb fades in on hover or scroll.",
  group: "Components",
  playground: <ScrollAreaPlayground />,
  examples: [
    {
      id: "horizontal",
      title: "Horizontal",
      description:
        "Content with `w-max` and `flex-row` keeps its width, so the strip scrolls sideways.",
      render: <ScrollAreaHorizontalDemo />,
      code: exampleSources["scroll-area/horizontal"],
    },
    {
      id: "both-axes",
      title: "Both axes",
      description:
        "One `ScrollArea.Scrollbar` per axis, plus a `ScrollArea.Corner` where the two meet.",
      render: <ScrollAreaBothAxesDemo />,
      code: exampleSources["scroll-area/both-axes"],
    },
  ],
  anatomy: `<ScrollArea className="h-40 max-w-lg rounded-box-6 border border-stroke-main-weak bg-surface-main-surface-1">
  <ScrollAreaViewport className="focus-visible:rounded-box-6">
    <ScrollAreaContent className="gap-3 p-3">
      {paragraphs.map((paragraph) => (
        <p className="text-14-regular text-text-main-base" key={paragraph}>
          {paragraph}
        </p>
      ))}
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar>
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
</ScrollArea>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "overflowEdgeThreshold",
          type: "number | { xStart?, xEnd?, yStart?, yEnd? }",
          default: "0",
          description:
            "Pixels before the `data-overflow-*` edge attributes flip.",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "Swaps the outer ` ` .",
        },
      ],
    },
    {
      part: "Viewport",
      props: [
        {
          name: "aria-label",
          type: "string",
          description: "Names the scroll region; ScrollArea adds none.",
        },
      ],
    },
    {
      part: "Scrollbar",
      props: [
        {
          name: "orientation",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          description: "One `Scrollbar` per axis.",
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description:
            "Keeps the scrollbar in the DOM when the axis does not overflow.",
        },
      ],
    },
  ],
  lintContract: {
    intro:
      "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: [
          "w-*",
          "min-w-*",
          "max-w-*",
          "h-*",
          "min-h-*",
          "max-h-*",
          "m-*",
          "order-*",
          "self-*",
          "col-*",
          "rounded-*",
          "border",
          "border-*",
          "bg-*",
          "after:shadow-*",
          "overflow-hidden",
          "isolate",
        ],
        lookWith: [""],
      },
      {
        part: "Content",
        accepts: [
          "w-*",
          "min-w-*",
          "max-w-*",
          "h-*",
          "min-h-*",
          "max-h-*",
          "flex-row",
          "flex-wrap",
          "grid",
          "grid-cols-*",
          "items-*",
          "justify-*",
          "gap-*",
          "p-*",
          "px-*",
          "py-*",
          "ps-*",
          "pe-*",
          "pt-*",
          "pb-*",
        ],
        lookWith: [""],
      },
      {
        part: "Scrollbar",
        accepts: ["translate-x-*", "translate-y-*"],
        lookWith: ["orientation"],
      },
      {
        part: "Viewport",
        accepts: ["focus-visible:rounded-*", "overscroll-*", "touch-*"],
        lookWith: [""],
      },
    ],
  },
  accessibility: [
    "`Viewport` gets `tabindex=\"0\"` only while it overflows, and keyboard scrolling is native. Name it with `aria-label` when the region needs a name.",
  ],
  stylingHooks: [
    {
      name: "data-component-item",
      description:
        "`scroll-area`, `scroll-area-viewport`, `scroll-area-content`, `scroll-area-scrollbar`, `scroll-area-thumb`, `scroll-area-corner`.",
    },
    {
      name: "State attributes",
      description:
        "Base UI state attributes, present only when true: `data-scrolling` and the edge attributes `data-has-overflow-{x,y}` and `data-overflow-{x,y}-{start,end}` on `Root`, `Viewport`, `Content`, and `Scrollbar` (`Thumb` has `data-scrolling` only); `data-hovering` on `Scrollbar`; `data-orientation` (`vertical` or `horizontal`) on `Scrollbar` and `Thumb`. A hovered thumb is `[data-component-item=\"scroll-area-scrollbar\"][data-hovering] > [data-component-item=\"scroll-area-thumb\"]`. Dialog, Drawer, and Command bodies embed a ScrollArea, so their scrollbars match these values too; scope with a child combinator or the owner's value.",
    },
  ],
  gotchas: [
    "`Root` has no intrinsic size, so nothing scrolls without a bound: `h-*` or `max-h-*` for vertical, a bounded width for horizontal, `min-h-0 flex-1` in a flex column.",
    "`Content` is `flex flex-col` at the viewport width, so wide children wrap instead of scrolling. For horizontal scrolling give it `w-max` (plus `flex-row` for a row, `min-w-full` to fill the viewport).",
    "Scrollbars show only on hover or while scrolling, and Base UI unmounts one whose axis does not overflow unless it has `keepMounted`. Without `Scrollbar` there is no visible affordance.",
    "Each axis needs its own `Scrollbar > Thumb`; add `Corner` only when both are present.",
    "Inside `Drawer`, set `data-base-ui-swipe-ignore=\"\"` on `Viewport` so scrolling does not start a swipe-to-dismiss (`Drawer.Content` already does this for its body).",
    "For edge fades, read `data-overflow-{x,y}-{start,end}` on `Root` or the `--scroll-area-overflow-{x,y}-{start,end}` pixel variables on `Viewport`. The variables are registered with `inherits: false`, so use them in `Viewport`'s own styles (a `mask-image`), not on its children or pseudo-elements.",
  ],
  patterns: [
    {
      title: "Horizontal strip",
      code: `<ScrollArea className="max-w-lg rounded-box-6 border border-stroke-main-weak bg-surface-main-surface-1">
  <ScrollAreaViewport className="focus-visible:rounded-box-6">
    <ScrollAreaContent className="w-max flex-row gap-3 p-3">
      {cells.map((cell) => (
        <div
          className="size-20 shrink-0 rounded-box-6 bg-surface-special-gray"
          key={cell}
        />
      ))}
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar orientation="horizontal">
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
</ScrollArea>`,
    },
    {
      title: "Both axes",
      code: `<ScrollArea className="h-64 max-w-lg rounded-box-6 border border-stroke-main-weak bg-surface-main-surface-1">
  <ScrollAreaViewport className="focus-visible:rounded-box-6">
    <ScrollAreaContent className="w-max p-3">
      <div className="grid grid-cols-[repeat(8,5rem)] gap-3">{cells}</div>
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar>
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
  <ScrollAreaScrollbar orientation="horizontal">
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
  <ScrollAreaCorner />
</ScrollArea>`,
    },
    {
      title: "Filling a flex column (header and footer stay put)",
      code: `<div className="flex h-80 flex-col">
  <header className="shrink-0">…</header>
  <ScrollArea className="min-h-0 w-full flex-1">
    <ScrollAreaViewport>
      <ScrollAreaContent className="gap-1 px-5 py-1">
        {children}
      </ScrollAreaContent>
    </ScrollAreaViewport>
    <ScrollAreaScrollbar>
      <ScrollAreaThumb />
    </ScrollAreaScrollbar>
  </ScrollArea>
  <footer className="shrink-0">…</footer>
</div>`,
    },
    {
      title: "Native scroller with the Mentha look (what Popover, Textarea, and Table use)",
      code: `<div className="scroll-area-scrollbar max-h-64 overflow-y-auto">…</div>`,
    },
  ],
})
