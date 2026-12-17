import { ConditionalContentMarkdownDemo } from "@/components/examples/conditional-content/markdown"
import { ConditionalContentTitleOnlyDemo } from "@/components/examples/conditional-content/title-only"
import { exampleSources } from "@/components/examples/generated-sources"
import { ConditionalContentPlayground } from "@/components/playgrounds/conditional-content"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "conditional-content",
  title: "Conditional content",
  description:
    "A striped sunken block that marks content shown only to some readers, with a header that names the condition and the content on a dashed card. It only draws: it hides and enforces nothing.",
  group: "Components",
  playground: <ConditionalContentPlayground />,
  examples: [
    {
      id: "title-only",
      title: "Title only",
      description:
        "The description is optional. Leave it out when the title says enough.",
      render: <ConditionalContentTitleOnlyDemo />,
      code: exampleSources["conditional-content/title-only"],
    },
    {
      id: "markdown",
      title: "Markdown blocks",
      description:
        "Inside Folium, pass data-folium-flow on ConditionalContentContent so several Markdown blocks get their spacing.",
      render: <ConditionalContentMarkdownDemo />,
      code: exampleSources["conditional-content/markdown"],
    },
  ],
  anatomy: `<ConditionalContent aria-labelledby="deploy-humans">
  <ConditionalContentHeader>
    <ConditionalContentTitle id="deploy-humans">
      Humans
    </ConditionalContentTitle>
    <ConditionalContentDescription>
      Visible on the web, not in Markdown
    </ConditionalContentDescription>
  </ConditionalContentHeader>
  <ConditionalContentContent data-folium-flow="">
    <p>Click Deploy in the dashboard to publish your changes.</p>
  </ConditionalContentContent>
</ConditionalContent>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "aria-labelledby, aria-label",
          type: "string",
          required: true,
          description:
            "The type requires one. Point aria-labelledby at the id on Title; use aria-label when there is no visible title.",
        },
        {
          name: "...props",
          type: 'ComponentProps<"div">',
          description: 'Sets role="group" unless you pass role.',
        },
      ],
    },
    {
      part: "Header",
      props: [
        {
          name: "...props",
          type: 'ComponentProps<"div">',
          description: "Spread onto the header container.",
        },
      ],
    },
    {
      part: "Title",
      props: [
        {
          name: "...props",
          type: 'ComponentProps<"div">',
          description: 'Sets dir="auto" unless you pass dir.',
        },
      ],
    },
    {
      part: "Description",
      props: [
        {
          name: "...props",
          type: 'ComponentProps<"div">',
          description:
            'Optional. Sets dir="auto" unless you pass dir.',
        },
      ],
    },
    {
      part: "Content",
      props: [
        {
          name: "data-folium-flow",
          type: "string",
          description:
            'Pass "" for Markdown with several blocks; without it, blocks touch inside .folium. Forwarded to the inner element that holds the children.',
        },
        {
          name: "...props",
          type: 'ComponentProps<"div">',
          description: "Spread onto the card, not the inner element.",
        },
      ],
    },
  ],
  stylingHooks: [
    { name: "conditional-content", description: "Root block." },
    { name: "conditional-content-header", description: "Header row." },
    { name: "conditional-content-title", description: "Condition title." },
    {
      name: "conditional-content-description",
      description: "Optional description beside the title.",
    },
    {
      name: "conditional-content-content",
      description: "Dashed card around the content.",
    },
    {
      name: "conditional-content-stroke",
      description: "The dashed SVG rect.",
    },
    {
      name: "conditional-content-body",
      description: "Holds the children inside the card.",
    },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  gotchas: [
    "It decides nothing. Check the condition and render the block only for readers who pass it; otherwise they see an empty labeled block.",
    "There is no icon slot.",
    "Keep the header out of exported Markdown with whatever attribute your exporter needs (e.g. data-markdown-ignore); props spread on Root, Header, and Content.",
    "Edge margins of the children are trimmed, so a leading h2 starts at the card padding.",
    "Nothing clips. Outside .folium, a wide pre or table needs its own scroller.",
    "A long unbroken string widens a parent that sizes to content (an auto grid track); give that parent min-w-0.",
    "Description hides when empty, and Content hides when it holds nothing. Whitespace text such as {\" \"} counts as content and draws an empty card.",
    "Content takes no dangerouslySetInnerHTML; render the HTML in a child.",
    "Title is not a heading, so blocks do not reach the heading list.",
    "text-main-weak measures about 3.2:1 on the stripes in light mode, a known token issue; axe reports it as incomplete over a gradient, so tests will not fail.",
  ],
})
