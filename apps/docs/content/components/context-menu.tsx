import { ContextMenuPlayground } from "@/components/playgrounds/context-menu"
import { ContextMenuPageCardDemo } from "@/components/examples/context-menu/page-card"
import { ContextMenuOptionsDemo } from "@/components/examples/context-menu/options"
import { ContextMenuSubmenuDemo } from "@/components/examples/context-menu/submenu"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "context-menu",
  title: "Context menu",
  description: "A menu that opens at the pointer on right-click or long-press; every item part is the same component as Menu.*.",
  group: "Components",
  playground: <ContextMenuPlayground />,
  examples: [
    {
      id: "page-card",
      title: "On a card",
      description: "The menu opens at the pointer. The card has tabIndex={0}, so on Windows and Linux \u21e7Shift+F10 opens it from the keyboard.",
      render: <ContextMenuPageCardDemo />,
      code: exampleSources["context-menu/page-card"],
    },
    {
      id: "options",
      title: "Checkbox and radio items",
      description: "Checkbox and radio items work as they do in Menu and stay open on toggle.",
      render: <ContextMenuOptionsDemo />,
      code: exampleSources["context-menu/options"],
    },
    {
      id: "submenu",
      title: "Submenu",
      description: "Submenus open beside the root popup, which stays anchored to the pointer.",
      render: <ContextMenuSubmenuDemo />,
      code: exampleSources["context-menu/submenu"],
    },
  ],
  anatomy: "<ContextMenu.Root>\n  <ContextMenu.Trigger\n    className=\"flex h-32 w-full max-w-100 items-center justify-center rounded-box-6 bg-surface-main-surface-1 text-14-regular text-text-main-base shadow-weak outline-hidden focus-visible:shadow-weak-focus data-popup-open:bg-surface-hover-base\"\n    tabIndex={0}\n  >\n    Right-click here\n  </ContextMenu.Trigger>\n  <ContextMenu.Portal>\n    <ContextMenu.Positioner>\n      <ContextMenu.Popup>\n        <ContextMenu.Item>\n          <CircleHalfFill />\n          Add to library\n        </ContextMenu.Item>\n        <ContextMenu.Item disabled>Export</ContextMenu.Item>\n        <ContextMenu.Separator />\n        <ContextMenu.Item variant=\"destructive\">Delete</ContextMenu.Item>\n      </ContextMenu.Popup>\n    </ContextMenu.Positioner>\n  </ContextMenu.Portal>\n</ContextMenu.Root>",
  props: [
  {
    "part": "Root",
    "props": [
      {
        "name": "open, defaultOpen, onOpenChange",
        "type": "Base UI",
        "description": ""
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "Right-click falls through to the browser's native menu.",
        "default": "false"
      }
    ]
  },
  {
    "part": "Trigger",
    "props": [
      {
        "name": "tabIndex",
        "type": "number",
        "description": "Pass 0 unless the trigger contains a focusable control, so the Menu key and ⇧ Shift + F10 (not on macOS) can open it. Mentha does not add it. Drop it when Root is disabled."
      },
      {
        "name": "render",
        "type": "ReactElement | function",
        "description": "Renders a by default. Keep it a, not a Button."
      }
    ]
  },
  {
    "part": "Positioner",
    "props": [
      {
        "name": "sideOffset",
        "type": "number | OffsetFunction",
        "description": "Mentha passes a function: -5 for top and bottom, 6 for inline sides, so the popup lands under the cursor and submenus keep the flyout gap. Do not pass a number."
      },
      {
        "name": "side, align",
        "type": "Base UI",
        "description": "Root popup \"bottom\", \"start\"; submenus \"inline-end\", \"start\"."
      }
    ]
  },
  {
    "part": "LinkItem",
    "props": [
      {
        "name": "href",
        "type": "string",
        "description": "Renders an."
      }
    ]
  },
  {
    "part": "CheckboxItemIndicator",
    "props": [
      {
        "name": "side",
        "type": "\"start\" | \"end\"",
        "description": "Added by Mentha.",
        "default": "\"start\""
      }
    ]
  },
  {
    "part": "RadioItem",
    "props": [
      {
        "name": "value",
        "type": "string",
        "description": "",
        "required": true
      }
    ]
  },
  {
    "part": "Shared by several parts",
    "props": [
      {
        "name": "variant",
        "type": "\"default\" | \"destructive\"",
        "description": "Added by Mentha.",
        "default": "\"default\""
      },
      {
        "name": "closeOnClick",
        "type": "boolean",
        "description": "CheckboxItem and RadioItem default to false.",
        "default": "true"
      },
      {
        "name": "keepMounted",
        "type": "boolean",
        "description": "Base UI: false. Keeps the check mark gutter reserved.",
        "default": "true"
      },
      {
        "name": "aria-current",
        "type": "boolean | \"true\" | \"false\" | \"page\" | \"step\" | \"location\" | \"date\" | \"time\"",
        "description": "Same as Menu.",
        "default": "Item"
      }
    ]
  }
],
  lintContract: {
  "intro": "Each part checks its className against this table. Anything else fails, and the message names what to change.",
  "rows": [
    {
      "part": "CheckboxItem",
      "accepts": [
        "hidden",
        "order-*"
      ],
      "lookWith": []
    },
    {
      "part": "Group",
      "accepts": [
        "hidden"
      ],
      "lookWith": []
    },
    {
      "part": "GroupLabel",
      "accepts": [
        "hidden",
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
      "lookWith": [
        "variant"
      ]
    },
    {
      "part": "ItemLabel",
      "accepts": [
        "truncate",
        "line-clamp-*",
        "flex",
        "flex-col",
        "items-*",
        "gap-*"
      ],
      "lookWith": []
    },
    {
      "part": "LinkItem",
      "accepts": [
        "hidden",
        "order-*"
      ],
      "lookWith": [
        "variant"
      ]
    },
    {
      "part": "Popup",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*"
      ],
      "lookWith": []
    },
    {
      "part": "RadioGroup",
      "accepts": [
        "hidden"
      ],
      "lookWith": []
    },
    {
      "part": "RadioItem",
      "accepts": [
        "hidden",
        "order-*"
      ],
      "lookWith": []
    },
    {
      "part": "Separator",
      "accepts": [
        "hidden",
        "py-*"
      ],
      "lookWith": []
    },
    {
      "part": "SubmenuTrigger",
      "accepts": [
        "hidden",
        "order-*"
      ],
      "lookWith": []
    },
    {
      "part": "Positioner",
      "accepts": [
        "z-*"
      ],
      "lookWith": []
    },
    {
      "part": "Trigger",
      "accepts": [
        "*"
      ],
      "lookWith": []
    }
  ]
},
  accessibility: [
  "Always provide a visible path to the same actions, such as a Menu button or row controls. <kbd>⇧F10</kbd> opens it on Windows and Linux only; macOS browsers fire no contextmenu event for it."
],
  gotchas: [
  "Below 640px the popup stays at the long-press point, with no bottom sheet or backdrop, but it still takes the shared Popup's max-sm: sheet styles (top-only radius, larger padding, slide-up motion). Test on touch.",
  "Every submenu level repeats Portal > Positioner > Popup.",
  "Trigger is select-none; do not put text users must copy inside it.",
  "There is no popup size or loading state."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks are Menu's with the context-menu- prefix (see [menu.md](https://www.mintlify.design/agents/menu.md)), submenus included. There is no backdrop. Trigger gets data-popup-open and data-pressed. <ContextMenu.Trigger render={<Tree.Row />}> keeps the tree row's value."
  }
],
})
