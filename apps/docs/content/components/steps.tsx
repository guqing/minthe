import { StepsPlayground } from "@/components/playgrounds/steps"
import { StepsDividedDemo } from "@/components/examples/steps/divided"
import { StepsRichContentDemo } from "@/components/examples/steps/rich-content"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "steps",
  title: "Steps",
  description:
    "An ordered list of steps, each with a title and a description, drawn as a timeline with a line between the markers or as divided rows.",
  group: "Components",
  playground: <StepsPlayground />,
  examples: [
    {
      id: "divided",
      title: "Divided",
      description:
        "Padded rows with a rule between them. Here `background` adds a gray card behind each step. Numbers pad to two digits.",
      render: <StepsDividedDemo />,
      code: exampleSources["steps/divided"],
    },
    {
      id: "rich-content",
      title: "Icons and rich content",
      description:
        "An icon replaces the number. A heading with an `id` makes a step linkable, and the content takes any block.",
      render: <StepsRichContentDemo />,
      code: exampleSources["steps/rich-content"],
    },
  ],
  anatomy: `<Steps marker="circle" line="dashed">
  <StepsItem>
    <StepsMarker />
    <StepsContent>
      <StepsTitle>Install the CLI</StepsTitle>
      <StepsDescription>Run the install command in your terminal.</StepsDescription>
    </StepsContent>
  </StepsItem>
  <StepsItem>
    <StepsMarker>
      <TerminalIcon />
    </StepsMarker>
    <StepsContent>
      <StepsTitle>
        <h3 id="deploy">Deploy your docs</h3>
      </StepsTitle>
      <p>Any rich content goes here: paragraphs, code blocks, nested Steps.</p>
    </StepsContent>
  </StepsItem>
</Steps>

<Steps variant="divided" background>…</Steps>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "variant",
          type: '"timeline" | "divided"',
          default: '"timeline"',
          description:
            '`"timeline"` joins the markers with a 1px line; `"divided"` draws padded rows with a 1px rule between them.',
        },
        {
          name: "marker",
          type: '"box" | "circle" | "number" | "dot"',
          default: '"box"',
          description:
            'Timeline only. `"box"` and `"circle"` sit on a gray square or circle, `"number"` is the bare digit, and `"dot"` is a 7px dot without a number.',
        },
        {
          name: "line",
          type: '"solid" | "dashed"',
          default: '"solid"',
          description: "Timeline only.",
        },
        {
          name: "background",
          type: "boolean",
          default: "false",
          description: "Divided only: a gray card behind each step.",
        },
        {
          name: "start",
          type: "number",
          default: "1",
          description: "The first step number, also set as the `start` attribute of the ` ` .",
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
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: ["variant", "marker", "line"],
      },
    ],
  },
  stylingHooks: [
    {
      name: "data-component-item",
      description:
        "`steps`, `steps-item`, `steps-marker`, `steps-marker-symbol`, `steps-content`, `steps-title`, `steps-description`. Root has `data-variant` (`timeline`, `divided`). The line is the `::after` of `steps-marker`, the number or dot is the `::before` of `steps-marker-symbol`, and the divided rule is the `::before` of `steps-item`. Use the child combinator when Steps can nest.",
    },
  ],
  gotchas: [
    "Numbers come from a CSS counter and screen readers read them from the marker, so never type them. `variant=\"divided\"` pads them to two digits (`01`).",
    "For a different number on one step, pass text: `<StepsMarker>7</StepsMarker>`. The next step still counts by position; `Item` takes no `value`. An empty `Marker` (no children, `false`, `null`) shows the number or dot.",
    "`Item` must be a direct child of `Root`, and `Marker` and `Content` direct children of `Item`, because the last step drops its line and bottom padding through that structure.",
    "For an anchor, pass an `<h2>` or `<h3>` with an `id` as the `Title` child, and put a link or copy button beside it in `Title`, not in `Marker`. The heading takes the title style and loses its margins.",
    "`Content` trims its first child's top margin and last child's bottom margin, so prose keeps the 4px title gap and 28px to the next step.",
    "A nested `Steps` in `Content` starts its own count and takes its own `marker`.",
    "`marker` and `line` work only with the timeline, `background` only with divided; the types reject other combinations.",
    "Inside `.folium`, the text takes the surrounding size and leading, including `--folium-size`; marker sizes do not change. Elsewhere it is 15/24.",
    "`Title` and `Description` set `dir=\"auto\"` but stay aligned to the list's side, so an English title on a right-to-left page sits next to its marker.",
  ],
})
