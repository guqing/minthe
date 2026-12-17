import { CodeBlockServerDemo } from "@/components/examples/code-block/server"
import { CodeBlockTabsDemo } from "@/components/examples/code-block/tabs"
import { CodeBlockLineMarksDemo } from "@/components/examples/code-block/line-marks"
import { CodeBlockExpandableDemo } from "@/components/examples/code-block/expandable"
import { CodeBlockPlayground } from "@/components/playgrounds/code-block"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "code-block",
  title: "Code block",
  description: "Syntax-highlighted code in a sunken tray, with a header, copy and wrap actions, line marks, an optional collapse, and tabbed or language-select groups.",
  group: "Components",
  playground: <CodeBlockPlayground />,
  examples: [
    {
      id: "server",
      title: "Server highlighting",
      description: "Highlighted on the server with `createHighlighter`, so the page ships colored HTML.",
      render: <CodeBlockServerDemo />,
      code: exampleSources["code-block/server"],
    },
    {
      id: "tabs",
      title: "Tabs",
      description: "One block per language. Tabs and panels share a `value`, and Copy copies the open panel.",
      render: <CodeBlockTabsDemo />,
      code: exampleSources["code-block/tabs"],
    },
    {
      id: "line-marks",
      title: "Line marks",
      description: "Pass line numbers in `lines` to `highlight()` to mark added, removed, and highlighted lines.",
      render: <CodeBlockLineMarksDemo />,
      code: exampleSources["code-block/line-marks"],
    },
    {
      id: "expandable",
      title: "Expandable",
      description: "A long file collapses to `collapsedLines` and gets an Expand row under it.",
      render: <CodeBlockExpandableDemo />,
      code: exampleSources["code-block/expandable"],
    },
  ],
  anatomy: "<CodeBlock className=\"w-full\">\n  <CodeBlockHeader>\n    <CodeBlockTitle>respond.ts</CodeBlockTitle>\n    <CodeBlockActions>\n      <CodeBlockWrap />\n      <CodeBlockCopy />\n    </CodeBlockActions>\n  </CodeBlockHeader>\n  <CodeBlockContent>\n    <CodeBlockCode code={source} language=\"ts\" />\n  </CodeBlockContent>\n</CodeBlock>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "layout",
          type: "\"default\" | \"inline\"",
          default: "\"default\"",
          required: false,
          description: "`inline` puts `Actions` beside a one-line card.",
        },
        {
          name: "lineNumbers",
          type: "boolean",
          default: "true",
          required: false,
          description: "Numbers stay pinned while the code scrolls sideways.",
        },
        {
          name: "scheme",
          type: "\"auto\" | \"dark\"",
          default: "\"auto\"",
          required: false,
          description: "`dark` keeps the block dark on a light page.",
        },
        {
          name: "expandable",
          type: "boolean",
          default: "false",
          required: false,
          description: "Collapses to `collapsedLines` and shows `Expand`. Nothing collapses by itself.",
        },
        {
          name: "collapsedLines",
          type: "number",
          default: "12",
          required: false,
          description: "",
        },
        {
          name: "expanded, defaultExpanded, onExpandedChange",
          type: "boolean",
          required: false,
          description: "`onExpandedChange` is `(expanded: boolean) => void`.",
        },
        {
          name: "wrapped, defaultWrapped, onWrappedChange",
          type: "boolean",
          required: false,
          description: "`onWrappedChange` is `(wrapped: boolean) => void`.",
        },
        {
          name: "value, defaultValue, onValueChange",
          type: "string",
          required: false,
          description: "Setting `value` or `defaultValue` turns the block into a group of `Panel`s.",
        },
      ],
    },
    {
      part: "Code",
      props: [
        {
          name: "highlighted",
          type: "HighlightedCode",
          required: false,
          description: "Server output from `highlighter.highlight` or `codeFromHast`.",
        },
        {
          name: "code, language",
          type: "string",
          required: false,
          description: "Without `highlighted`, highlights in the browser once the block nears the viewport.",
        },
        {
          name: "lines",
          type: "{ add, remove, highlight, focus }",
          required: false,
          description: "1-based line numbers. Client path only; the server takes `lines` in `highlight()`.",
        },
        {
          name: "notation",
          type: "boolean",
          required: false,
          description: "Reads and strips `// [!code ++]`, `--`, `highlight`, `focus` comments.",
        },
        {
          name: "streaming",
          type: "boolean",
          required: false,
          description: "Re-highlights only the changed tail as `code` grows.",
        },
        {
          name: "themes",
          type: "ThemeSource | { light: ThemeSource; dark: ThemeSource }",
          default: "{ light: \"github-light-default\", dark: \"dark-plus\" }",
          required: false,
          description: "A Shiki theme name or object. Client path only.",
        },
      ],
    },
    {
      part: "Copy",
      props: [
        {
          name: "text",
          type: "string",
          required: false,
          description: "Copied instead of the rendered code, e.g. without a shell prompt.",
        },
        {
          name: "onCopy",
          type: "({ text }) => void",
          required: false,
          description: "",
        },
      ],
    },
    {
      part: "Action",
      props: [
        {
          name: "label",
          type: "string",
          required: true,
          description: "Tooltip and accessible name. Children are the icon.",
        },
      ],
    },
    {
      part: "LanguageSelect",
      props: [
        {
          name: "items",
          type: "{ value, label, icon? }[]",
          required: true,
          description: "Drives the same `value` as `Tabs`. With `icon`, the trigger shows only the icon.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "aria-label",
          type: "string",
          default: "Copy",
          required: false,
          description: "Defaults: `\"Copy code\"`, `\"Wrap lines\"`, `\"Code\"`, `\"Language\"`. Pass localized text.",
        },
        {
          name: "value",
          type: "string",
          default: "Tab",
          required: true,
          description: "",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "Focuses the code so it can scroll." },
    { keys: "← / →", action: "Moves between tabs." },
    { keys: "Home / End", action: "First or last tab." },
    { keys: "Enter / Space", action: "Shows the focused tab’s panel." },
    { keys: "Esc", action: "Closes the action tooltip or type popup." },
  ],
  stylingHooks: [
    { name: "data-component-item=\"code-block\"", description: "Root; `data-layout`, `data-open`, `data-wrapped`." },
    { name: "data-component-item=\"code-block-header\"", description: "The header row." },
    { name: "data-component-item=\"code-block-title\"", description: "The file name." },
    { name: "data-component-item=\"code-block-actions\" / -copy / -wrap / -action", description: "Action buttons." },
    { name: "data-component-item=\"code-block-content\" / -card / -viewport", description: "The card and scroll viewport." },
    { name: "data-component-item=\"code-block-code\"", description: "The `<pre>`; `data-language`, `data-gutter`." },
    { name: "data-component-item=\"code-block-gutter\"", description: "Line numbers." },
    { name: "data-component-item=\"code-block-tab\" / -panel", description: "Tabbed groups." },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*", "min-h-0"],
        lookWith: ["layout", "scheme"],
      },
      {
        part: "Content",
        accepts: ["h-*", "max-h-*"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "Copy and Wrap have stable accessible names and expose their state.",
    "Tabs follow the tablist keyboard pattern with Arrow keys, Home/End, and Enter/Space.",
    "The code is a real `<pre>` with a focusable viewport so it can scroll.",
    "Line marks are visual emphasis; the source text remains complete for copy and print.",
  ],
  gotchas: [
    "Create the highlighter once at module scope.",
    "Unknown languages fall back to plain text.",
    "Theme italic, bold, and underline are dropped; only colors apply.",
    "Don’t wrap `Code` in your own scroll container.",
  ],
  patterns: [
    {
      title: "Tabs per language",
      description: "Use one block per language and share `value` between tabs and panels.",
      code: "<CodeBlock defaultValue=\"python\">\n  <CodeBlockHeader>\n    <CodeBlockTabs aria-label=\"Language\">\n      <CodeBlockTab value=\"python\">Python</CodeBlockTab>\n      <CodeBlockTab value=\"go\">Go</CodeBlockTab>\n    </CodeBlockTabs>\n    <CodeBlockActions><CodeBlockCopy /></CodeBlockActions>\n  </CodeBlockHeader>\n  <CodeBlockPanel value=\"python\">…</CodeBlockPanel>\n</CodeBlock>",
    },
  ],
})
