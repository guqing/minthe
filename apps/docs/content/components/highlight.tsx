import { HighlightProseDemo } from "@/components/examples/highlight/prose"
import { HighlightPaletteDemo } from "@/components/examples/highlight/palette"
import { HighlightMarkDemo } from "@/components/examples/highlight/mark"
import { HighlightPlayground } from "@/components/playgrounds/highlight"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "highlight",
  title: "Highlight",
  description: "An inline run of text with a text color, a background color, or both, like the text and background colors in Notion.",
  group: "Components",
  playground: <HighlightPlayground />,
  examples: [
    {
      id: "prose",
      title: "In prose",
      description: "Text color, background, or both on a run of prose. Links and inline code inside keep their own look.",
      render: <HighlightProseDemo />,
      code: exampleSources["highlight/prose"],
    },
    {
      id: "palette",
      title: "Colors",
      description: "Six text colors and seven backgrounds, alone or paired.",
      render: <HighlightPaletteDemo />,
      code: exampleSources["highlight/palette"],
    },
    {
      id: "mark",
      title: "Search match",
      description: "Render a `<mark>` only when the run matters to the user's task, such as a search hit.",
      render: <HighlightMarkDemo />,
      code: exampleSources["highlight/mark"],
    },
  ],
  anatomy: "<p>\n  Deploys run on every push. <Highlight color=\"red\">Never commit secrets</Highlight>,\n  and keep <Highlight background=\"orange\">preview branches short</Highlight>.\n</p>",
  props: [
    {
      part: "Highlight",
      props: [
        {
          name: "color",
          type: "\"red\" | \"orange\" | \"green\" | \"blue\" | \"violet\" | \"plum\"",
          required: false,
          description: "Text color: palette step 11, or 12 under `prefers-contrast: more`. Inherited when unset.",
        },
        {
          name: "background",
          type: "\"gray\" | \"red\" | \"orange\" | \"green\" | \"blue\" | \"violet\" | \"plum\"",
          required: false,
          description: "Fill: palette step 3, or `surface-special-gray` for `\"gray\"`. No fill by default.",
        },
        {
          name: "render",
          type: "ReactElement",
          required: false,
          description: "Rendered instead of the ` `, such as ` `. Highlight's children and color classes win; other props merge.",
        },
      ],
    },
  ],
  keys: [
  ],
  stylingHooks: [
    { name: "data-component-item=\"highlight\"", description: "The inline run." },
    { name: "data-color", description: "Current text color." },
    { name: "data-background", description: "Current background." },
    { name: "data-folium-inline", description: "Marks the run as inline content for Folium." },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
    ],
  },
  accessibility: [
    "Screen readers do not hear the color, so never make it the only carrier of meaning.",
    "Use `render={<mark />}` only for a search hit or a passage under discussion.",
    "Links inside keep their color and underline, and inline code keeps its chip.",
    "Every color and background pair reaches 4.5:1 in both modes.",
  ],
  gotchas: [
    "Every color × background pair reaches 4.5:1 in both modes.",
    "Avoid `background=\"gray\"` on `surface-main-surface-sunken-1`.",
    "With `render={<mark />}`, pass `background` too.",
    "The fill has no padding, so it never shifts text or line height.",
  ],
  patterns: [
    {
      title: "Search match",
      description: "Use a mark for a search hit or a passage under discussion.",
      code: "<p>\n  Search found{\" \"}\n  <Highlight background=\"plum\" render={<mark />}>rate limit</Highlight>{\" \"}\n  in the API reference.\n</p>",
    },
  ],
})
