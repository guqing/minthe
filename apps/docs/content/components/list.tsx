import { ListPlayground } from "@/components/playgrounds/list"
import { ListBulletedDemo } from "@/components/examples/list/bulleted"
import { ListNumberedDemo } from "@/components/examples/list/numbered"
import { ListBoxedDemo } from "@/components/examples/list/boxed"
import { ListChecklistDemo } from "@/components/examples/list/checklist"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "list",
  title: "List",
  description:
    "A bulleted, numbered, or checked list for docs prose, drawn as a `<ul>` or `<ol>` with CSS markers.",
  group: "Components",
  playground: <ListPlayground />,
  examples: [
    {
      id: "bulleted",
      title: "Bulleted",
      description:
        "The default bullets. Nest a `List.Root` inside an item, and the marker changes at each level.",
      render: <ListBulletedDemo />,
      code: exampleSources["list/bulleted"],
    },
    {
      id: "numbered",
      title: "Numbered",
      description:
        '`marker="number"` renders an `<ol>` . Nested levels count `1.` , `a.` , and `i.`',
      render: <ListNumberedDemo />,
      code: exampleSources["list/numbered"],
    },
    {
      id: "boxed",
      title: "Boxed numbers",
      description:
        "Boxed numbers, here continuing from step 4 with `start` .",
      render: <ListBoxedDemo />,
      code: exampleSources["list/boxed"],
    },
    {
      id: "checklist",
      title: "Checklist",
      description:
        "A read-only Checkbox in `List.Marker` . Checked items switch to weak text.",
      render: <ListChecklistDemo />,
      code: exampleSources["list/checklist"],
    },
  ],
  anatomy: `<List marker="number">
  <ListItem>Install the CLI and sign in.</ListItem>
  <ListItem>
    Create a docs project.
    <List marker="number">
      <ListItem>Pick a theme.</ListItem>
    </List>
  </ListItem>
</List>

<List>
  <ListItem>
    <ListMarker>
      <Checkbox aria-label="Write the quickstart" checked readOnly />
    </ListMarker>
    Write the quickstart
  </ListItem>
</List>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "marker",
          type: '"dot" | "number" | "box"',
          default: '"dot"',
          description:
            '`"dot"` renders a ` ` ; `"number"` and `"box"` render an ` ` .',
        },
        {
          name: "start",
          type: "number",
          description:
            'A whole number, only with `marker="number"` or `"box"` . Defaults to `1` , or to the item count when `reversed` .',
        },
        {
          name: "reversed",
          type: "boolean",
          default: "false",
          description:
            'Only with `marker="number"` or `"box"` . Counts down, like ` ` .',
        },
      ],
    },
    {
      part: "Item",
      props: [
        {
          name: "value",
          type: "number",
          description:
            "A whole number. Sets this item's number; later items count on from it.",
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
        lookWith: ["marker"],
      },
    ],
  },
  gotchas: [
    "`Item` is a block, not a flex row. Pass text, `<code>`, links and `<strong>` straight in, so inline Markdown stays on one line.",
    "`dot` text starts 24px from the inline start. For `number` and `box`, the gutter fits the widest number: 24px up to two digits, then wider, so the text moves toward the end as numbers grow. Numbers end 8px before the text.",
    "Nest a `List` inside a `ListItem`. The nested list indents by the parent's gutter and gets 6px above it; a margin class on the nested `Root` replaces the 6px. Markers cycle every three levels: disc, ring, square; `1.`, `a.`, `i.`. Each list type counts only its own levels, so a numbered list inside a bulleted item starts at `1.`.",
    "When the list starts at 1, the CSS numbers are hidden from screen readers, so don't repeat them in the text. With another `start`, `reversed`, or an item `value`, screen readers read the visible number out.",
    "A checklist item turns weak when its `ListMarker` holds a checked Checkbox or native checkbox. Use `readOnly` for docs checklists; Checkbox then drops its hover and pointer cursor. Name each checkbox after the task (`aria-label` or `aria-labelledby`), not its state.",
    "Markers stay on the first line. A first child with its own top margin pushes the text below the marker.",
    "Inside `.folium`, the text takes the surrounding size and leading, including `--folium-size`; marker sizes do not change. Elsewhere List is 15/24 and ignores a smaller parent size.",
  ],
  patterns: [
    {
      title: "Markdown mapping",
      code: `const components = {
  ul: (props) => <List {...props} />,
  ol: ({ start, reversed, type: _type, ...props }) => (
    <List marker="number" reversed={reversed} start={start} {...props} />
  ),
  li: ({ value, ...props }) => (
    <ListItem
      value={value === undefined ? undefined : Number(value)}
      {...props}
    />
  ),
};`,
    },
    {
      title: "Counting down",
      description: "Renders `2.` and `1.`.",
      code: `<List marker="number" reversed>
  <ListItem>Ship the release.</ListItem>
  <ListItem>Write the changelog.</ListItem>
</List>`,
    },
    {
      title: "Boxed numbers from a given step",
      code: `<List marker="box" start={4}>
  <ListItem>Add a custom domain.</ListItem>
  <ListItem>Invite your team.</ListItem>
</List>`,
    },
  ],
})
