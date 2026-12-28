import { DividerPlayground } from "@/components/playgrounds/divider"
import LabelExample from "@/components/examples/divider/label"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "divider",
  title: "Divider",
  description: "A 0.5px hairline rule, horizontal or vertical, optionally with a centered text label.",
  group: "Components",
  playground: <DividerPlayground />,
  examples: [
    {
      id: "label",
      title: "With a label",
      description: "A horizontal divider takes a short text label, centered between two lines.",
      render: <LabelExample />,
      code: exampleSources["divider/label"],
    },
  ],
  anatomy: "import { Divider } from \"@minthe-ui/ui/divider\";\n\n<div className=\"max-w-lg\">\n  <p>Content above the divider.</p>\n  <Divider variant=\"solid\" />\n  <p>Content between the dividers.</p>\n  <Divider variant=\"dashed\">continue with</Divider>\n  <p>Content below the divider.</p>\n</div>;",
  props: [
    {
      part: "Divider",
      props: [
        {
          name: "variant",
          required: true,
          type: "\"solid\" | \"dashed\"",
          description: "`solid` uses `stroke-main-base`; `dashed` draws 6px dashes and gaps in `stroke-main-strong`. The only color control.",
        },
        {
          name: "orientation",
          type: "\"horizontal\" | \"vertical\"",
          default: "\"horizontal\"",
          description: "Horizontal: full width, 4px padding above and below. Vertical: an 8px-wide column with `self-stretch`.",
        },
        {
          name: "className",
          type: "string",
          description: "Outer element only.",
        },
        {
          name: "style",
          type: "CSSProperties",
          description: "Outer element only.",
        },
      ],
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"divider\"",
      description: "The outer element, with `data-orientation` and `data-variant`.",
    },
    {
      name: "data-component-item=\"divider-line\"",
      description: "Each hairline. A labeled divider has two; pick one with `:first-child` or `:last-child`.",
    },
    {
      name: "data-component-item=\"divider-label\"",
      description: "The centered label.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Divider",
        accepts: ["m-*", "order-*", "self-*", "col-*", "me-*", "ms-*", "mx-*", "my-*", "pb-*", "pt-*", "py-*"],
        lookWith: ["variant", "orientation"],
      },
    ],
  },
  accessibility: [
    "无标签分隔线渲染为 role=\"separator\" 并带 aria-orientation。",
    "带文字标签的水平分隔线不渲染 separator；两条线都是 aria-hidden，读屏器只会读出标签文字。",
    "纯装饰分隔可传 role=\"none\"；需要名称的分隔线可传 aria-label。",
  ],
  gotchas: [
    "A vertical divider needs a flex or grid parent with a definite height; in block flow it collapses to 0.",
    "A vertical line is absolutely positioned across its column, so `py-*` doesn't shorten it. Use `my-*`; never `h-*`.",
    "Inset a horizontal line with `mx-*` (or `ms-*`/`me-*`) on the Divider itself. `px-*` does nothing; don't add width classes or a wrapper.",
    "The label is text only; no icons or buttons.",
  ],
  patterns: [
    {
      title: "Auth \"or\" divider between a button and a field",
      description: "A horizontal divider takes a short text label, centered between two lines.",
      code: "<Button size=\"base\" variant=\"secondary\">Continue with GitHub</Button>\n<Divider variant=\"solid\">or</Divider>\n<Input placeholder=\"you@example.com\" />",
    },
    {
      title: "Vertical rule in a toolbar row",
      description: "A vertical divider is an 8px-wide column with `self-stretch`; give the row a definite height.",
      code: "<div className=\"flex items-center gap-3\">\n  <span>Content</span>\n  <Divider orientation=\"vertical\" variant=\"solid\" />\n  <span>Content</span>\n</div>",
    },
    {
      title: "Flush against padded rows inside a card",
      description: "Remove the built-in 4px padding with `py-0`.",
      code: "<div className=\"px-4 py-3\">Option A</div>\n<Divider className=\"py-0\" variant=\"dashed\" />\n<div className=\"px-4 py-3\">Option B</div>",
    },
  ],
})
