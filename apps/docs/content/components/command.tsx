import { CommandPlayground } from "@/components/playgrounds/command"
import { CommandGroupedDemo } from "@/components/examples/command/grouped"
import { CommandPathsDemo } from "@/components/examples/command/paths"
import { CommandTranslatedDemo } from "@/components/examples/command/translated"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "command",
  title: "Command",
  description: "Command palette: a search input over a grouped result list, inside a top-aligned modal, built on Base UI Autocomplete.",
  group: "Components",
  playground: <CommandPlayground />,
  examples: [
    {
      id: "grouped",
      title: "Grouped results",
      description: "Groups passed to Command.Root filter as you type, with a separator between them.",
      render: <CommandGroupedDemo />,
      code: exampleSources["command/grouped"],
    },
    {
      id: "paths",
      title: "Results with paths",
      description: "Command.ItemPath shows the section each setting lives in, after its name.",
      render: <CommandPathsDemo />,
      code: exampleSources["command/paths"],
    },
    {
      id: "translated",
      title: "Translated",
      description: "Each built-in string is the children of its own part, with an English default. Compose Command.Empty and Command.Footer to translate them.",
      render: <CommandTranslatedDemo />,
      code: exampleSources["command/translated"],
    },
  ],
  anatomy: "<Command.Dialog open={open} onOpenChange={setOpen}>\n  <Command.Portal>\n    <Command.Backdrop />\n    <Command.Viewport>\n      <Command.Popup>\n        <Command.Title>Search</Command.Title>\n        <Command.Root items={entries}>\n          <Command.Input aria-label=\"Search\" placeholder=\"Search\u2026\" />\n          <Command.Content>\n            <Command.Empty />\n            <Command.List>\n              {(item: Entry) => (\n                <Command.Item\n                  key={item.id}\n                  onClick={() => run(item)}\n                  value={item}\n                >\n                  <item.icon />\n                  <Command.ItemText>{item.label}</Command.ItemText>\n                </Command.Item>\n              )}\n            </Command.List>\n          </Command.Content>\n          <Command.Footer />\n        </Command.Root>\n      </Command.Popup>\n    </Command.Viewport>\n  </Command.Portal>\n</Command.Dialog>",
  props: [
  {
    "part": "Dialog",
    "props": [
      {
        "name": "open, defaultOpen, onOpenChange, onOpenChangeComplete",
        "type": "Base UI",
        "description": "Command.Trigger is not needed when a hotkey drives open."
      }
    ]
  },
  {
    "part": "Popup",
    "props": [
      {
        "name": "finalFocus",
        "type": "boolean | RefObject<HTMLElement | null> | function",
        "description": "Pass false when the chosen action moves focus itself."
      }
    ]
  },
  {
    "part": "Root",
    "props": [
      {
        "name": "items",
        "type": "unknown[] | { value?: unknown; items: unknown[] }[]",
        "description": "A flat array, or groups. Drives built-in filtering, Empty, and Collection."
      },
      {
        "name": "filter",
        "type": "((item, query, itemToString?) => boolean) | null",
        "description": "Defaults to a contains match on label. Pass null when your app ranks results itself."
      },
      {
        "name": "value, onValueChange",
        "type": "string",
        "description": "The typed query. Control it for async search."
      },
      {
        "name": "open, inline, autoHighlight, keepHighlight",
        "type": "boolean | \"always\"",
        "description": "Mentha sets true, true, \"always\", true (Base UI: all false ). Leave them."
      }
    ]
  },
  {
    "part": "Input",
    "props": [
      {
        "name": "aria-label, placeholder, enterKeyHint",
        "type": "string",
        "description": "enterKeyHint defaults to \"go\". ⌘ Ctrl + Enter or ⇧ Shift + Enter clicks the highlighted LinkItem with that modifier, so its onClick runs, then opens a new tab unless onClick called event.preventDefault()."
      }
    ]
  },
  {
    "part": "Content",
    "props": [
      {
        "name": "loading",
        "type": "boolean",
        "description": "Shows Loading and keeps Empty silent.",
        "default": "false"
      }
    ]
  },
  {
    "part": "Group",
    "props": [
      {
        "name": "items",
        "type": "unknown[]",
        "description": "This group's items, taken from the group object List passes. Collection inside it renders them."
      }
    ]
  },
  {
    "part": "Collection",
    "props": [
      {
        "name": "children",
        "type": "(item, index) => ReactNode",
        "description": "Renders the rows of the enclosing Group. No element of its own."
      }
    ]
  },
  {
    "part": "Item",
    "props": [
      {
        "name": "value",
        "type": "unknown",
        "description": "The item object, one per row, compared with Object.is."
      },
      {
        "name": "onClick, closeOnClick, disabled",
        "type": "function, boolean, boolean",
        "description": "closeOnClick defaults to true. Enter clicks the highlighted row, which closes Command.Dialog unless onClick calls event.preventDefault()."
      }
    ]
  },
  {
    "part": "LinkItem",
    "props": [
      {
        "name": "href, target, rel",
        "type": "native",
        "description": "Renders a real. Use render={ } for client routing."
      },
      {
        "name": "closeOnClick",
        "type": "boolean",
        "description": "Stays open on a modified click, a middle-click, or a target other than _self.",
        "default": "true"
      }
    ]
  },
  {
    "part": "ItemPath",
    "props": [
      {
        "name": "segments",
        "type": "string[]",
        "description": "",
        "required": true
      },
      {
        "name": "max",
        "type": "number",
        "description": "The minimum is 3. Longer paths show the first segment, …, then the last ones.",
        "default": "3"
      }
    ]
  },
  {
    "part": "Highlight",
    "props": [
      {
        "name": "text, query",
        "type": "string",
        "description": "Wraps matched words in. Pass locale for Turkish casing.",
        "required": true
      }
    ]
  },
  {
    "part": "useFilter",
    "props": [
      {
        "name": "(options?)",
        "type": "Intl.CollatorOptions & { locale? }",
        "description": "Returns { contains, startsWith, endsWith }, each (item, query, itemToString?) => boolean, for a custom filter built on the same collator."
      }
    ]
  },
  {
    "part": "useFilteredItems",
    "props": [
      {
        "name": "()",
        "type": "returns T[]",
        "description": "The current filtered items, read inside Root. Treat the array as read-only."
      }
    ]
  }
],
  lintContract: {
  "intro": "Each part checks its className against this table. Anything else fails, and the message names what to change.",
  "rows": [
    {
      "part": "Backdrop",
      "accepts": [
        "z-*"
      ],
      "lookWith": []
    },
    {
      "part": "EmptyDescription",
      "accepts": [
        "text-pretty"
      ],
      "lookWith": []
    },
    {
      "part": "GroupLabel",
      "accepts": [
        "tabular-nums"
      ],
      "lookWith": []
    },
    {
      "part": "Item",
      "accepts": [
        "hidden",
        "order-*"
      ],
      "lookWith": []
    },
    {
      "part": "ItemDescription",
      "accepts": [
        "line-clamp-*"
      ],
      "lookWith": []
    },
    {
      "part": "ItemMeta",
      "accepts": [
        "tabular-nums"
      ],
      "lookWith": []
    },
    {
      "part": "LinkItem",
      "accepts": [
        "hidden",
        "order-*"
      ],
      "lookWith": []
    },
    {
      "part": "Popup",
      "accepts": [
        "w-*",
        "max-w-*"
      ],
      "lookWith": []
    },
    {
      "part": "Status",
      "accepts": [
        "hidden",
        "justify-*",
        "text-center"
      ],
      "lookWith": []
    },
    {
      "part": "Viewport",
      "accepts": [
        "z-*"
      ],
      "lookWith": []
    }
  ]
},
  accessibility: [
  "Focus stays in the input while the arrow keys move the highlight; the visually hidden Command.Title names the dialog. Give Input an aria-label."
],
  gotchas: [
  "Command.Title is required, even though it is visually hidden.",
  "Built-in filtering and Empty need items on Root. Static <Command.Item> children without items are never filtered.",
  "With filter={null}, pass pre-ranked items; you may reorder groups between renders. Drop empty groups yourself.",
  "The same entity in two groups needs two value objects. Never key rows by array index.",
  "Items close the dialog after onClick. To run work after the exit animation, store it and run it in onOpenChangeComplete(false).",
  "<mark> inside ItemText and ItemDescription gets the gray match fill at the same weight. Pre-built HTML through dangerouslySetInnerHTML works; do not add bold.",
  "Loading shows exactly while loading is true. Debounce in your app if fast answers flicker.",
  "ItemShortcut and Footer hide on touch devices. ItemShortcut is aria-hidden; add aria-keyshortcuts on the row only when the shortcut works.",
  "Input already ignores <kbd>Enter</kbd> during IME composition and while held. Your own key handlers on it must skip event.nativeEvent.isComposing and event.repeat. Match <kbd>⌥</kbd> shortcuts on event.code, skip AltGraph outside macOS, and avoid <kbd>⌥E</kbd>, <kbd>⌥U</kbd>, <kbd>⌥N</kbd>, <kbd>⌥I</kbd>, and <kbd>⌥</kbd> with backtick: they are dead keys on macOS.",
  "There are no nested pages; swap items instead.",
  "Command.Root also works without Command.Dialog; then nothing closes on activation."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks follow command-<part-kebab>. Exceptions: Content renders command-scroll-area (the fixed-height panel) around command-content; ItemPath segments are command-item-path-label and command-item-path-separator; each <mark> is command-highlight; Loading adds command-loading-label and command-loading-separator. Dialog, Root, Portal, Collection, and Query render no hook. Trigger, Close, Input, Item, and LinkItem drop their value when you pass render. Row icons have no hook: target [data-component-item=\"command-item\"] > svg. Item and LinkItem get data-highlighted and data-disabled, so a hover look is [data-component-item=\"command-item\"][data-highlighted]:not([data-disabled]). List gets data-empty. Input's data-popup-open is always set here, so it tells you nothing."
  }
],
  keys: [
  {
    "keys": "---",
    "action": "---"
  },
  {
    "keys": "<kbd>⌘Enter</kbd> <kbd>⇧Enter</kbd>",
    "action": "Opens the highlighted LinkItem in a new tab"
  },
  {
    "keys": "<kbd>Home</kbd> <kbd>End</kbd>",
    "action": "Move the caret in the input, not the highlight"
  }
],
})
