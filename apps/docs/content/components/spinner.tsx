import { SpinnerPlayground } from "@/components/playgrounds/spinner"
import InlineExample from "@/components/examples/spinner/inline"
import InComponentsExample from "@/components/examples/spinner/in-components"
import ColorExample from "@/components/examples/spinner/color"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "spinner",
  title: "Spinner",
  description: "Indeterminate 16px spinner: a static track circle plus a rotating arc.",
  group: "Components",
  playground: <SpinnerPlayground />,
  examples: [
    {
      id: "inline",
      title: "With a label",
      description: "The spinner is hidden from screen readers, so pair it with visible text.",
      render: <InlineExample />,
      code: exampleSources["spinner/inline"],
    },
    {
      id: "in-components",
      title: "Inside Badge and Alert",
      description: "Passed bare to a Badge or Alert icon slot, the spinner takes that component's colors.",
      render: <InComponentsExample />,
      code: exampleSources["spinner/in-components"],
    },
    {
      id: "color",
      title: "Size and color",
      description: "`size-*` resizes it. `text-*` or `--spinner-arc` recolors the arc, and `--spinner-track` recolors the ring.",
      render: <ColorExample />,
      code: exampleSources["spinner/color"],
    },
  ],
  anatomy: "import { Spinner } from \"@minthe-ui/ui/spinner\";\n\n<p className=\"flex items-center gap-2 text-text-main-weak\">\n  <Spinner /> Saving…\n</p>;",
  props: [
    {
      part: "Spinner",
      props: [
        {
          name: "className",
          type: "string",
          description: "Takes `size-*`, `text-*`, placement, and the two variables below. Restating the built-in `size-4`, `shrink-0`, or `text-icon-main-base` fails lint.",
        },
      ],
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"spinner\"",
      description: "The `<svg>`. No state attributes.",
    },
    {
      name: "data-component-item=\"spinner-track\"",
      description: "The static ring.",
    },
    {
      name: "data-component-item=\"spinner-indicator\"",
      description: "The rotating arc.",
    },
    {
      name: "--spinner-arc / --spinner-track",
      description: "CSS variables on the Spinner or any ancestor. The arc defaults to `currentColor`; the track defaults to `var(--icon-main-weaker)`. Inside a host the `<svg>` keeps `spinner`, so scope by the host: `[data-component-item=\"button\"] [data-component-item=\"spinner\"]`.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Spinner",
        accepts: ["m-*", "order-*", "self-*", "col-*", "size-*", "text-*", "[--spinner-arc:*]", "[--spinner-track:*]"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "Spinner is always `aria-hidden` and announces nothing. Pair it with visible text, or your own `sr-only` or `aria-live` label.",
  ],
  gotchas: [
    "A parent `text-*` does not recolor the arc, because the SVG sets `text-icon-main-base` on itself. Put `text-*` on the Spinner, or set `[--spinner-arc:var(--token)]` on it or an ancestor.",
    "The track never follows `currentColor`. On filled surfaces set both variables, as Button does: brand `[--spinner-arc:var(--text-main-on-brand)] [--spinner-track:var(--icon-main-alpha)]`; primary `[--spinner-arc:var(--text-main-on-inverse)] [--spinner-track:var(--surface-hover-inverse)]`.",
    "Reduced motion is handled (slowed to a 3s linear turn); add no `motion-reduce:` rules.",
    "`AlertTitle icon={<Spinner />}` (20px) and `Badge icon={<Spinner />}` (16px) paint it from their variant or color. Pass it bare, with no wrapper or variables.",
    "Spinner has no delay, minimum time, or label. For a loading button use `<Button loading>`, which owns the 400ms minimum and the announcement.",
  ],
  patterns: [
    {
      title: "Recolor",
      description: "Use `size-*` to resize; `text-*` or `--spinner-arc` recolors the arc.",
      code: "<Spinner className=\"text-text-alert-destructive\" />\n<Spinner className=\"size-6 [--spinner-arc:var(--icon-special-violet)]\" />",
    },
  ],
})
