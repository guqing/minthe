import { ColorPaletteLightFillsDemo } from "@/components/examples/color-palette/light-fills"
import { ColorPalettePlayground } from "@/components/playgrounds/color-palette"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "color-palette",
  title: "Color palette",
  description: "Filled color tiles with a name and a value, in a grid ( `variant=\"compact\"` ) or in titled rows ( `variant=\"table\"` ). It has no copy action.",
  group: "Components",
  playground: <ColorPalettePlayground />,
  examples: [
    {
      id: "light-fills",
      title: "Light fills",
      description: "Light fills switch the whole palette to dark text, and a white tile gets an edge so it stays visible.",
      render: <ColorPaletteLightFillsDemo />,
      code: exampleSources["color-palette/light-fills"],
    },
  ],
  anatomy: "<ColorPalette variant=\"compact\">\n  <ColorPaletteItems>\n    <ColorPaletteItem color=\"#3B82F6\">\n      <ColorPaletteName>blue-500</ColorPaletteName>\n      <ColorPaletteValue>#3B82F6</ColorPaletteValue>\n    </ColorPaletteItem>\n  </ColorPaletteItems>\n</ColorPalette>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "variant",
          type: "\"compact\" | \"table\"",
          default: "\"compact\"",
          required: false,
          description: "`compact`: tiles at least 112px tall, 12px padding. `table`: at least 80px tall, 8px block and 10px inline padding.",
        },
      ],
    },
    {
      part: "Item",
      props: [
        {
          name: "color",
          type: "string",
          required: true,
          description: "Any CSS color, the same in both themes.",
        },
      ],
    },
  ],
  keys: [
  ],
  stylingHooks: [
    { name: "data-component-item=\"color-palette\"", description: "Root; `data-variant`." },
    { name: "data-component-item=\"color-palette-items\"", description: "The tile list." },
    { name: "data-component-item=\"color-palette-item\"", description: "A tile; `data-needs-black` when dark text is forced." },
    { name: "data-component-item=\"color-palette-row\" / -title", description: "Table row and title." },
    { name: "data-component-item=\"color-palette-name\" / -value", description: "Tile text." },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: ["variant"],
      },
    ],
  },
  accessibility: [
    "`Items` is a list; screen readers read each tile’s name and value, not its fill.",
    "Tiles are not interactive and have no copy action.",
    "Text color is computed for 4.5:1 contrast.",
    "A value other than 3- or 6-digit hex or `rgb()` forces dark text because it cannot be measured.",
  ],
  gotchas: [
    "Text color is computed for 4.5:1: white when that passes, otherwise `#202020`.",
    "Tiles render in sRGB, so wide-gamut colors are clipped.",
    "A color with alpha is drawn opaque over the default page color.",
    "A tile close to the page color gets a `stroke-main-base` edge.",
  ],
  patterns: [
    {
      title: "Semantic token table",
      description: "Document brand colors with names and values.",
      code: "<ColorPalette variant=\"table\">\n  <ColorPaletteRow>\n    <ColorPaletteTitle>Primary</ColorPaletteTitle>\n    <ColorPaletteItems>…</ColorPaletteItems>\n  </ColorPaletteRow>\n</ColorPalette>",
    },
  ],
})
