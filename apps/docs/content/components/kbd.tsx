import { KbdPlayground } from "@/components/playgrounds/kbd"
import ProseExample from "@/components/examples/kbd/prose"
import KeysExample from "@/components/examples/kbd/keys"
import InControlsExample from "@/components/examples/kbd/in-controls"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "kbd",
  title: "Kbd",
  description: "Keyboard shortcut hint: one `<kbd>` that renders modifier icons on Mac and words (`Ctrl+K`) on Windows and Linux. It does not bind the shortcut.",
  group: "Components",
  playground: <KbdPlayground />,
  examples: [
    {
      id: "prose",
      title: "In text",
      description: "In running text, the key follows the paragraph size. A sequence is separate keys with a word between them.",
      render: <ProseExample />,
      code: exampleSources["kbd/prose"],
    },
    {
      id: "keys",
      title: "Modifiers and named keys",
      description: "Modifiers render as icons on a Mac and as words on Windows and Linux. Named keys such as `enter` replace the children.",
      render: <KeysExample />,
      code: exampleSources["kbd/keys"],
    },
    {
      id: "in-controls",
      title: "In controls",
      description: "Host slots such as the Button `shortcut` prop and `Input.Shortcut` pick the key fill and hide the key on touch devices.",
      render: <InControlsExample />,
      code: exampleSources["kbd/in-controls"],
    },
  ],
  anatomy: "import { Kbd } from \"@minthe-ui/ui/kbd\";\n\n<p>\n  Press <Kbd meta>K</Kbd> to open the command menu, or <Kbd>/</Kbd> to focus\n  search. Press <Kbd>G</Kbd> then <Kbd>D</Kbd> to go to the dashboard, or{\" \"}\n  <Kbd meta>K</Kbd> + <Kbd down /> to move through results.\n</p>;",
  props: [
    {
      part: "Kbd",
      props: [
        {
          name: "meta",
          type: "boolean",
          default: "false",
          description: "⌘ icon on Mac, `Ctrl` on Windows and Linux.",
        },
        {
          name: "ctrl",
          type: "boolean",
          default: "false",
          description: "⌃ icon on Mac, `Ctrl` on Windows and Linux.",
        },
        {
          name: "alt",
          type: "boolean",
          default: "false",
          description: "⌥ icon on Mac, `Alt` on Windows and Linux.",
        },
        {
          name: "shift",
          type: "boolean",
          default: "false",
          description: "⇧ icon on Mac, `Shift` on Windows and Linux.",
        },
        {
          name: "enter, esc, tab, backspace, space, up, down, left, right",
          type: "boolean",
          default: "undefined",
          description: "Named key; replaces `children`. `esc` renders the word `Esc`; the rest render icons.",
        },
        {
          name: "surface",
          type: "1 | 2",
          default: "undefined",
          description: "Key fill. Unset renders `surface-2`, or the host's fill inside a host slot. Set it only on a ground you built.",
        },
        {
          name: "className",
          type: "string",
          description: "Merged onto the `<kbd>`.",
        },
      ],
    },
    {
      part: "KbdPlatformScript",
      props: [
        {
          name: "nonce",
          type: "string",
          default: "undefined",
          description: "Only for apps with a strict CSP.",
        },
      ],
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"kbd\"",
      description: "The `<kbd>`.",
    },
    {
      name: "data-component-item=\"kbd-separator\"",
      description: "The Windows `+` between keys.",
    },
    {
      name: "data-component-item=\"kbd-icon\"",
      description: "Every glyph `<svg>`. Mac and Windows forms are both in the DOM and CSS hides one, so target Windows with `html.win`.",
    },
    {
      name: "data-surface",
      description: "Set only when you pass `surface` (`1` or `2`). Inside a host, scope by the host value: `[data-component-item=\"button\"] [data-component-item=\"kbd\"]`.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Kbd",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "Hosts (Button `shortcut`, `Menu.ItemShortcut`, `Input.Shortcut`) are `aria-hidden`: put `aria-keyshortcuts=\"Meta+K\"` on the button, item, or control. If the handler binds Control on Windows and Linux, list both: `\"Meta+K Control+K\"`.",
    "In prose, each modifier and glyph key is a `role=\"img\"` with a spoken name (\"Command\", \"Return\").",
  ],
  gotchas: [
    "The file is `\"use client\"`, but Kbd takes only static props, so Server Components render it.",
    "Hosts hide their Kbd on touch devices on their own (including `TooltipTitle shortcut`); add no `max-sm:hidden` or pointer check. A Kbd in prose stays visible; hide it with the `touch:` variant when the reader may have no keyboard.",
    "Only one named key renders. With several, the first of `backspace, down, enter, esc, left, right, space, tab, up` wins silently.",
    "`meta` and `ctrl` both become `Ctrl` on Windows, so `<Kbd ctrl meta>` shows one `Ctrl`.",
    "A chord is one `<Kbd>` (`<Kbd meta shift>K</Kbd>`); Kbd draws the Windows `+`. Write sequences as separate `<Kbd>`s with \"then\" between them. Put a literal `+` between two `<Kbd>`s only to join non-modifier keys. Keep punctuation outside the tags.",
    "Only the listed glyphs become icons; other characters render as text. `⎋` is spoken \"Escape\" but has no icon; use `esc`.",
    "Kbd has no hover, focus, or disabled styling; hosts dim it when their field or item is disabled.",
    "`dir=\"ltr\"` is forced so modifier order stays canonical in RTL text; do not pass `dir`.",
    "Do not add `::selection` rules inside a Kbd; selection and copy (`⌘K` or `Ctrl+K`) already work.",
  ],
  patterns: [
    {
      title: "Menu item",
      description: "Pair the shortcut with `aria-keyshortcuts` on the item.",
      code: "<MenuItem aria-keyshortcuts=\"Meta+Shift+S\">\n  Save to cloud\n  <Kbd meta shift>\n    S\n  </Kbd>\n</MenuItem>",
    },
    {
      title: "Search field",
      description: "The host slot picks the key fill and hides the key on touch devices.",
      code: "<Input\n  aria-keyshortcuts=\"Meta+K\"\n  aria-label=\"Search\"\n  placeholder=\"Search…\"\n  type=\"search\"\n/>\n<Kbd meta>K</Kbd>",
    },
  ],
})
