import { SkeletonPlayground } from "@/components/playgrounds/skeleton"
import TextExample from "@/components/examples/skeleton/text"
import RowsExample from "@/components/examples/skeleton/rows"
import CardExample from "@/components/examples/skeleton/card"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "skeleton",
  title: "Skeleton",
  description: "A placeholder block with a seamless looping shimmer; you set its whole shape.",
  group: "Components",
  playground: <SkeletonPlayground />,
  examples: [
    {
      id: "text",
      title: "Text lines",
      description: "Size each bar to the line it stands in for, and shorten the last one like real text.",
      render: <TextExample />,
      code: exampleSources["skeleton/text"],
    },
    {
      id: "rows",
      title: "List rows",
      description: "Build the placeholder rows the same way as the loaded rows, so nothing moves on the swap.",
      render: <RowsExample />,
      code: exampleSources["skeleton/rows"],
    },
    {
      id: "card",
      title: "Card",
      description: "A loading card. Put `aria-busy=\"true\"` on the region; the skeleton itself is hidden from screen readers.",
      render: <CardExample />,
      code: exampleSources["skeleton/card"],
    },
  ],
  anatomy: "import { Skeleton } from \"@minthe-ui/ui/skeleton\";\n\n<div aria-busy=\"true\" className=\"flex items-center gap-2.5\">\n  <Skeleton className=\"size-8 rounded-full\" />\n  <div className=\"flex flex-col gap-1.5\">\n    <Skeleton className=\"h-4 w-32\" />\n    <Skeleton className=\"h-3 w-20\" />\n  </div>\n</div>;",
  props: [
    {
      part: "Skeleton",
      props: [
        {
          name: "variant",
          type: "\"shimmer\" | \"static\"",
          default: "\"shimmer\"",
          description: "`\"static\"` is the bare fill with no shimmer.",
        },
        {
          name: "className",
          type: "string",
          description: "Sets shape and placement.",
        },
      ],
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"skeleton\"",
      description: "The element, also inside Table and Chart loading states (scope by ancestor). No state attributes.",
    },
    {
      name: "::after",
      description: "The shimmer, present only with `variant=\"shimmer\"`.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Skeleton",
        accepts: ["w-*", "min-w-*", "max-w-*", "h-*", "min-h-*", "max-h-*", "m-*", "order-*", "self-*", "col-*", "rounded-*", "aspect-*", "inline-block", "align-*"],
        lookWith: ["variant"],
      },
    ],
  },
  accessibility: [
    "Skeleton is `aria-hidden`. Put `aria-busy=\"true\"` on the loading region. The swap to real content is silent; add your own live region only for long loads.",
  ],
  gotchas: [
    "Do not replace a rendered `Avatar` with a Skeleton: `AvatarImage` shows its own shimmer while loading, so a Skeleton doubles it and shifts the chip on swap.",
    "Mirror the real layout (same wrapper, gaps, widths) so nothing shifts on swap. Shorten the last text line (`w-2/3`).",
    "Shape it with width and height classes; children are ignored.",
    "Add no animation or opacity pulse of your own; reduced motion already falls back to the static fill.",
    "There are no component-shaped presets. Compose blocks; Table's loading state already composes rows.",
  ],
  patterns: [
    {
      title: "Loading card",
      description: "Mirror the real layout so nothing shifts on swap.",
      code: "<div\n  aria-busy=\"true\"\n  className=\"flex w-80 flex-col gap-4 rounded-box-8 bg-surface-main-surface-1 p-4 shadow-weak\"\n>\n  <Skeleton className=\"h-5 w-24\" />\n  <Skeleton className=\"h-40 w-full rounded-box-6\" />\n  <Skeleton className=\"h-4 w-full\" />\n  <Skeleton className=\"h-4 w-2/3\" />\n</div>;",
    },
    {
      title: "Static",
      description: "For example in a dense list.",
      code: "<Skeleton className=\"h-4 w-40\" variant=\"static\" />",
    },
  ],
})
