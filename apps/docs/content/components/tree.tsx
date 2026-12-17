import { TreePlayground } from "@/components/playgrounds/tree"
import { TreeHighlightDemo } from "@/components/examples/tree/highlight"
import { TreeNavigationDemo } from "@/components/examples/tree/navigation"
import { TreeCheckboxesDemo } from "@/components/examples/tree/checkboxes"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "tree",
  title: "Tree",
  description:
    'A file or navigation tree ( `role="tree"` ) with folders that open in place, indent guides, and an optional highlighted branch.',
  group: "Components",
  playground: <TreePlayground />,
  examples: [
    {
      id: "highlight",
      title: "Highlighted item",
      description:
        "`highlight` on an item draws a brand band over it and everything inside it.",
      render: <TreeHighlightDemo />,
      code: exampleSources["tree/highlight"],
    },
    {
      id: "navigation",
      title: "Chevrons and counts",
      description:
        "Chevrons on every row keep the labels aligned, and `Tree.End` shows a trailing count.",
      render: <TreeNavigationDemo />,
      code: exampleSources["tree/navigation"],
    },
    {
      id: "checkboxes",
      title: "Checkboxes",
      description:
        "Checking a folder checks its pages. A partly checked folder shows a minus.",
      render: <TreeCheckboxesDemo />,
      code: exampleSources["tree/checkboxes"],
    },
  ],
  anatomy: `<Tree aria-label="Project files">
  <TreeItem defaultExpanded value="src">
    <TreeRow>
      <TreeFolderIcon />
      <TreeLabel>src</TreeLabel>
    </TreeRow>
    <TreeGroup>
      <TreeItem highlight>
        <TreeRow>
          <TreeFileIcon />
          <TreeLabel>index.ts</TreeLabel>
        </TreeRow>
      </TreeItem>
    </TreeGroup>
  </TreeItem>
</Tree>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "aria-label, aria-labelledby",
          type: "string",
          description:
            "One of the two is required. Name the tree in the page language.",
        },
        {
          name: "expanded",
          type: "string[]",
          description: "The controlled open folders, by item `value` .",
        },
        {
          name: "onExpandedChange",
          type: "(values: string[]) => void",
          description: "Fires on every open and close, controlled or not.",
        },
        {
          name: "checked, defaultChecked",
          type: "string[]",
          description:
            "The checked leaf values. Any of the three check props turns checkboxes on.",
        },
        {
          name: "onCheckedChange",
          type: "(values: string[]) => void",
          description:
            "Receives leaf values only; folder states are derived.",
        },
      ],
    },
    {
      part: "Item",
      props: [
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "The item stays focusable and cannot be checked. A folder's checked state counts only its enabled items, unless all of them are disabled.",
        },
        {
          name: "value",
          type: "string",
          description:
            "Defaults to a generated id. Set it when `Root` is controlled.",
        },
        {
          name: "defaultExpanded",
          type: "boolean",
          default: "false",
          description: "The uncontrolled initial state.",
        },
        {
          name: "highlight",
          type: "boolean",
          default: "false",
          description:
            'Draws a brand band over the item and everything inside it. Every row in the band gets the description "Highlighted".',
        },
      ],
    },
  ],
  lintContract: {
    intro:
      "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [{ part: "Root", accepts: ["*"], lookWith: [""] }],
  },
  keys: [
    { keys: "↓ / ↑", action: "Moves to the next or previous item" },
    {
      keys: "→",
      action: "Opens a closed folder, or moves to the first child of an open one",
    },
    { keys: "←", action: "Closes an open folder, or moves to the parent folder" },
    { keys: "Home / End", action: "Jumps to the first or last item" },
    { keys: "Enter", action: "Opens or closes the focused folder" },
    {
      keys: "Space",
      action: "Opens or closes the focused folder; in a checkbox tree, checks the item",
    },
    {
      keys: "Shift+Space",
      action:
        "In a checkbox tree, copies the last clicked item's state to every item between it and this one",
    },
    { keys: "*", action: "Opens every sibling folder" },
  ],
  accessibility: [
    "One Tab stop for the whole tree: the first highlighted visible item, otherwise the first item. Typing jumps to an item by name, and ← and → swap in RTL. When a folder closes with focus inside it, focus moves to the folder.",
  ],
  stylingHooks: [
    {
      name: "data-component-item",
      description:
        "`tree`, `tree-item`, `tree-row`, `tree-group`, `tree-label`, `tree-icon`, `tree-folder-icon`, `tree-file-icon`, `tree-chevron`, `tree-checkbox`, `tree-checkbox-box` (the visible 15px box inside `tree-checkbox`), `tree-end`. `HighlightDescription` renders no DOM. `Root`, `Item`, `Row`, and `Group` drop their value when you pass `render`, so the element you render keeps its own.",
    },
    {
      name: "State attributes",
      description:
        "Present only when true: `data-depth` (from 0) on item and row; `data-open`, `data-expandable` (a folder, not a leaf), `data-checked`, `data-indeterminate`, and `data-disabled` on the row; `data-checked`, `data-indeterminate`, and `data-disabled` on `tree-checkbox` and `tree-checkbox-box`; `data-active` on the outermost highlighted item and its row. Items nest, so `[data-component-item=\"tree-item\"] [data-component-item=\"tree-label\"]` matches every level below; scope to the row or to `data-depth`. In a checkbox tree, a closed group stays in the DOM with `hidden`, so a `display` rule on `tree-group` shows it.",
    },
  ],
  gotchas: [
    "An item is a folder only when its `TreeGroup` has children; an empty `Group` makes a leaf.",
    "Children of `Root` and `Group` must be `TreeItem` elements. Your own wrapper components are fine if they render no DOM; a wrapper `<div>` hides the tree from VoiceOver (a development warning says so).",
    "Closed folders render nothing, so find in page and print skip their contents. In a checkbox tree they stay in the DOM, hidden, so a closed folder still shows checked or mixed.",
    "For checkboxes, give every item a `value`. Checking a folder checks its enabled descendants; a partly checked folder shows a minus and checks everything on click. Clicking the checkbox checks; clicking the row opens. Shift-click works like ⇧Space.",
    "Keep a checkbox tree to a few thousand items, because it renders every closed folder hidden.",
    "Put `TreeChevron` on every row of a tree that uses chevrons; leaves keep an empty slot so labels line up.",
    "`Chevron`, `Checkbox`, and `FolderIcon` read their state from the `TreeRow` they sit in; render them inside `TreeRow`.",
    "`TreeFileIcon` and `TreeFolderIcon` (open and closed glyphs) are built in; pass any other 16px glyph to `TreeIcon`.",
    "To hide an item, leave it out of the JSX: CSS-hidden items still count in keyboard order and in \"x of y\".",
    "Long names truncate. `TreeLabel` sets `title` to its text; when a child component renders the text, pass `title` yourself.",
  ],
  patterns: [
    {
      title: "Controlled, with expand all",
      code: `const [expanded, setExpanded] = useState<string[]>([]);
<Button onClick={() => setExpanded(["guides", "api"])}>Expand all</Button>
<Tree aria-label="Pages" expanded={expanded} onExpandedChange={setExpanded}>
  <TreeItem value="guides">…</TreeItem>
</Tree>;`,
    },
    {
      title: "Checkbox tree",
      code: `const [checked, setChecked] = useState<string[]>([]);
<Tree
  aria-label="Pages to export"
  checked={checked}
  onCheckedChange={setChecked}
>
  <TreeItem value="guides">
    <TreeRow>
      <TreeCheckbox />
      <TreeChevron />
      <TreeFolderIcon />
      <TreeLabel>Guides</TreeLabel>
    </TreeRow>
    <TreeGroup>…</TreeGroup>
  </TreeItem>
</Tree>`,
    },
    {
      title: "Chevron row with a count",
      code: `<TreeRow>
  <TreeChevron />
  <TreeFolderIcon />
  <TreeLabel>Getting started</TreeLabel>
  <TreeEnd>24</TreeEnd>
</TreeRow>`,
    },
  ],
})
