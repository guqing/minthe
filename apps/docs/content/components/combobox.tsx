import { ComboboxPlayground } from "@/components/playgrounds/combobox"
import { ComboboxLabeledDemo } from "@/components/examples/combobox/labeled"
import { ComboboxChipsDemo } from "@/components/examples/combobox/chips"
import { ComboboxGroupsDemo } from "@/components/examples/combobox/groups"
import { ComboboxInvalidDemo } from "@/components/examples/combobox/invalid"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "combobox",
  title: "Combobox",
  description: "A text field with a filtered popup list, built on Base UI Combobox and Field. The field parts match Input's, and the popup parts match Select's.",
  group: "Components",
  playground: <ComboboxPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Search and pick",
      description: "Type to filter, move with the arrow keys, and pick with Enter. The clear button shows only while there is a value.",
      render: <ComboboxLabeledDemo />,
      code: exampleSources["combobox/labeled"],
    },
    {
      id: "chips",
      title: "Multiple with chips",
      description: "With multiple, picks become chips. Backspace in the empty input removes the last one.",
      render: <ComboboxChipsDemo />,
      code: exampleSources["combobox/chips"],
    },
    {
      id: "groups",
      title: "Groups",
      description: "Groups with labels and separators. A disabled item stays visible but cannot be picked.",
      render: <ComboboxGroupsDemo />,
      code: exampleSources["combobox/groups"],
    },
    {
      id: "invalid",
      title: "Invalid",
      description: "An invalid Field draws the destructive ring and swaps the helper text for the error.",
      render: <ComboboxInvalidDemo />,
      code: exampleSources["combobox/invalid"],
    },
  ],
  anatomy: "\"use client\";\nconst REGIONS = [\n  { label: \"Frankfurt (eu-central-1)\", value: \"fra1\" },\n  { label: \"Virginia (us-east-1)\", value: \"iad1\" },\n];\n\n<Combobox.Field name=\"region\">\n  <Combobox.Header>\n    <Combobox.Label>Region</Combobox.Label>\n  </Combobox.Header>\n  <Combobox.Root items={REGIONS}>\n    <Combobox.InputGroup size=\"base\">\n      <Combobox.Input placeholder=\"Search regions\" />\n      <Combobox.Clear />\n      <Combobox.Trigger />\n    </Combobox.InputGroup>\n    <Combobox.Portal>\n      <Combobox.Positioner>\n        <Combobox.Popup>\n          <Combobox.Empty>No region found.</Combobox.Empty>\n          <Combobox.List>\n            {(region: (typeof REGIONS)[number]) => (\n              <Combobox.Item key={region.value} value={region}>\n                <Combobox.ItemIndicator />\n                <Combobox.ItemText>{region.label}</Combobox.ItemText>\n              </Combobox.Item>\n            )}\n          </Combobox.List>\n        </Combobox.Popup>\n      </Combobox.Positioner>\n    </Combobox.Portal>\n  </Combobox.Root>\n  <Combobox.Description>Helper text</Combobox.Description>\n</Combobox.Field>;",
  props: [
  {
    "part": "Field",
    "props": [
      {
        "name": "name, disabled, invalid, validate",
        "type": "Base UI",
        "description": "As on Input.Root. cascades to the input, Clear, Trigger, and Tooltip.Info."
      }
    ]
  },
  {
    "part": "Root",
    "props": [
      {
        "name": "items",
        "type": "{ label, value }[] | { value, items }[]",
        "description": "The second form is grouped. Drives filtering and Empty; without it nothing filters."
      },
      {
        "name": "value, defaultValue, onValueChange",
        "type": "Value | Value[] | null",
        "description": "Pass the item object, not its value string. An array when multiple is set."
      },
      {
        "name": "multiple",
        "type": "boolean",
        "description": "Indicators become checkboxes. Mount items under the Mentha root, which ItemIndicator reads it from.",
        "default": "false"
      },
      {
        "name": "filter",
        "type": "((item, query) => boolean) | null",
        "description": "null means you filter (async). Default: a locale-aware \"contains\" match."
      },
      {
        "name": "inputValue, onInputValueChange",
        "type": "string",
        "description": "Leave inputValue uncontrolled; read it through onInputValueChange. details.reason === \"item-press\" means a selection caused the change."
      },
      {
        "name": "virtualized",
        "type": "boolean",
        "description": "You render the rows with @tanstack/react-virtual; see Patterns.",
        "default": "false"
      },
      {
        "name": "isItemEqualToValue",
        "type": "(item, value) => boolean",
        "description": "Compare by id when item objects are rebuilt."
      },
      {
        "name": "itemToStringLabel, itemToStringValue",
        "type": "(item) => string",
        "description": "Only for objects not shaped as { label, value }."
      },
      {
        "name": "readOnly, disabled, required",
        "type": "boolean",
        "description": "",
        "default": "false"
      },
      {
        "name": "openOnInputClick",
        "type": "boolean",
        "description": "",
        "default": "true"
      },
      {
        "name": "autoHighlight",
        "type": "boolean | \"always\"",
        "description": "true highlights the first match once the user types, so Enter picks it. \"always\" also highlights on open. Set it for creatable lists.",
        "default": "false"
      }
    ]
  },
  {
    "part": "InputGroup",
    "props": [
      {
        "name": "size",
        "type": "\"base\" | \"small\"",
        "description": "32px or 28px.",
        "required": true
      },
      {
        "name": "surface",
        "type": "1 | 2",
        "description": "",
        "default": "1"
      }
    ]
  },
  {
    "part": "Trigger",
    "props": [
      {
        "name": "variant",
        "type": "\"icon\" | \"field\"",
        "description": "\"icon\" is the chevron button in the group. \"field\" is the whole control for the input-in-popup layout; it needs size and accepts surface.",
        "default": "\"icon\""
      }
    ]
  },
  {
    "part": "Clear",
    "props": [
      {
        "name": "aria-label",
        "type": "string",
        "description": "Renders only while there is something to clear.",
        "default": "\"Clear\""
      }
    ]
  },
  {
    "part": "Chip",
    "props": [
      {
        "name": "aria-label",
        "type": "string",
        "description": "Not required by the type, but set it to the option label. Children: ChipLabel and ChipRemove."
      }
    ]
  },
  {
    "part": "ChipRemove",
    "props": [
      {
        "name": "aria-label",
        "type": "string",
        "description": "Not required by the type, but set it to \"Remove {label}\". Renders a Cross icon by default."
      }
    ]
  },
  {
    "part": "Value",
    "props": [
      {
        "name": "placeholder, children",
        "type": "ReactNode | (value) => ReactNode",
        "description": "Inside Chips, the function child renders the chips and the Input."
      }
    ]
  },
  {
    "part": "ItemIndicator",
    "props": [
      {
        "name": "keepMounted",
        "type": "boolean",
        "description": "Mentha default; reserves the 16px column. Leave it on.",
        "default": "true"
      }
    ]
  },
  {
    "part": "Collection",
    "props": [
      {
        "name": "children",
        "type": "(item) => ReactNode",
        "description": "Renders the items of the enclosing Group. No element."
      }
    ]
  },
  {
    "part": "useFilter",
    "props": [
      {
        "name": "(options?)",
        "type": "Intl.CollatorOptions & { locale?, multiple?, value? }",
        "description": "Returns { contains, startsWith, endsWith }, each (item, query, itemToString?) => boolean, for a custom filter."
      }
    ]
  },
  {
    "part": "useFilteredItems",
    "props": [
      {
        "name": "()",
        "type": "returns Item[]",
        "description": "The items left after filtering; call it inside Popup (virtualized lists)."
      }
    ]
  },
  {
    "part": "Positioner",
    "props": [
      {
        "name": "sideOffset",
        "type": "number",
        "description": "Mentha default; Base UI's is 0.",
        "default": "6"
      },
      {
        "name": "align",
        "type": "\"start\" | \"center\" | \"end\"",
        "description": "Mentha default; Base UI's is \"center\".",
        "default": "\"start\""
      }
    ]
  }
],
  lintContract: {
  "intro": "Each part checks its className against this table. Anything else fails, and the message names what to change.",
  "rows": [
    {
      "part": "Header",
      "accepts": [
        "justify-between"
      ],
      "lookWith": []
    },
    {
      "part": "Label",
      "accepts": [
        "sr-only"
      ],
      "lookWith": []
    },
    {
      "part": "Backdrop",
      "accepts": [
        "z-*"
      ],
      "lookWith": []
    },
    {
      "part": "Empty",
      "accepts": [
        "hidden",
        "justify-*",
        "text-center"
      ],
      "lookWith": []
    },
    {
      "part": "Field",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "m-*",
        "order-*",
        "self-*",
        "col-*"
      ],
      "lookWith": []
    },
    {
      "part": "Item",
      "accepts": [
        "absolute",
        "inset-x-0",
        "top-0",
        "w-full",
        "h-*",
        "contain-*",
        "group",
        "group/*"
      ],
      "lookWith": []
    },
    {
      "part": "ItemEnd",
      "accepts": [
        "gap-*",
        "self-*"
      ],
      "lookWith": []
    },
    {
      "part": "ItemText",
      "accepts": [
        "flex",
        "items-*",
        "gap-*"
      ],
      "lookWith": []
    },
    {
      "part": "List",
      "accepts": [
        "hidden"
      ],
      "lookWith": []
    },
    {
      "part": "Popup",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "max-h-*"
      ],
      "lookWith": []
    },
    {
      "part": "Positioner",
      "accepts": [
        "z-*"
      ],
      "lookWith": [
        "align"
      ]
    },
    {
      "part": "Row",
      "accepts": [
        "absolute",
        "inset-x-0",
        "top-0",
        "w-full",
        "h-*",
        "gap-*"
      ],
      "lookWith": []
    },
    {
      "part": "Separator",
      "accepts": [
        "py-*",
        "pt-*",
        "pb-*"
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
    }
  ]
},
  accessibility: [
  "The input is the only tab stop; Clear, Trigger, and ChipRemove are pointer targets (tabIndex={-1}), so add no buttons that expect a Tab stop. The field Label names the input and the trigger, overriding an aria-label on Trigger. Keys beyond the listbox defaults: <kbd>Home</kbd>/<kbd>End</kbd> move the caret; <kbd>Backspace</kbd> in an empty input removes the last chip; <kbd>←</kbd> from the start of the input moves onto the chips. <kbd>Esc</kbd> closes the popup; on a closed popup it clears the input and the selection, so inside a Dialog the first <kbd>Esc</kbd> reaches the Dialog only when the combobox is empty."
],
  gotchas: [
  "The whole subtree is client code: Combobox.List takes a function child.",
  "multiple: render the Input inside the Chips > Value function child, after the chips, or chips and text stop wrapping together.",
  "Typed text that matches nothing is dropped on close, and <kbd>Esc</kbd> restores the selected label. \"Keep free text\" is an autocomplete, not this.",
  "Empty needs items on Root.",
  "Creatable has no API: append a synthetic \"Create …\" item when nothing matches, let filter pass it, intercept it in onValueChange, and set autoHighlight, or <kbd>Enter</kbd> does nothing on the lone Create row.",
  "Async: filter={null}, drive items yourself, skip the refetch when the onInputValueChange reason is \"item-press\", and show progress in Status.",
  "Input inside the popup: Trigger variant=\"field\" with size, holding Value and Icon, as the control, and Input as the first child of Popup. The popup becomes a dialog and focuses the input. A Separator right after that <input> sits flush with no padding; leave its className off and do not wrap the input.",
  "Leading content in items goes between ItemIndicator and ItemText, as in Select. ItemText takes className=\"flex items-center gap-1.5\" only for a two-part label; badges and counts go in ItemEnd. Two-line labels: build as in [select.md](https://www.mintlify.design/agents/select.md).",
  "Items need stable identity: build items and every item object in useMemo or at module scope, and pass isItemEqualToValue when objects are rebuilt from server data. A fresh object per render re-syncs the input text, which undoes keystrokes and breaks <kbd>Delete</kbd> and Clear. Controlling inputValue fights the same re-sync.",
  "List scrolls on its own; never wrap it in a ScrollArea. An inline list with no Popup (for example in a Menu.Popup) takes its cap from a wrapper: <div className=\"flex max-h-60 min-h-0 flex-col\"><Combobox.List aria-label=\"Models\">…</Combobox.List></div>.",
  "Virtualize unbounded lists (files, branches, members). The virtualizer must live in a component inside Popup, next to Combobox.List; a hook in the field component never sees the portaled list.",
  "A disabled Field also disables Tooltip.Info, so put a reason users must read in Description."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks follow combobox-<part-kebab> (no bare combobox: Root, Portal, and Collection render nothing), plus combobox-separator-line, combobox-description-icon/-text, combobox-error-icon/-text. combobox-input appears in the group and in the popup; scope it with [data-component-item=\"combobox-popup\"]. InputGroup, Input, and Trigger carry field state plus data-popup-open, data-readonly, and data-list-empty. Item has data-selected, data-highlighted, data-disabled. Positioner and Popup have data-side, data-align, and data-empty. The popup is portaled, so a selector starting at combobox-field never reaches it. Empty and Status stay mounted while empty; pair them with:not(:empty)."
  }
],
})
