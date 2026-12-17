import { SelectPlayground } from "@/components/playgrounds/select"
import { SelectLabeledDemo } from "@/components/examples/select/labeled"
import { SelectInvalidDemo } from "@/components/examples/select/invalid"
import { SelectMultipleDemo } from "@/components/examples/select/multiple"
import { SelectGroupsDemo } from "@/components/examples/select/groups"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "select",
  title: "Select",
  description: "A single- or multi-value picker built on Base UI Select and Field. The trigger looks like an Input field, the popup looks like a Menu, and the label, description, and error parts are the Input ones.",
  group: "Components",
  playground: <SelectPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Label and description",
      description: "The trigger reads like an Input, with the same label, optional marker, info tooltip, and helper text. The popup opens with the selected item over the trigger.",
      render: <SelectLabeledDemo />,
      code: exampleSources["select/labeled"],
    },
    {
      id: "invalid",
      title: "Invalid",
      description: "An invalid Field draws the destructive ring and swaps the helper text for the error.",
      render: <SelectInvalidDemo />,
      code: exampleSources["select/invalid"],
    },
    {
      id: "multiple",
      title: "Multiple values",
      description: "With multiple, every pick toggles and the popup stays open. A function in Select.Value formats the array.",
      render: <SelectMultipleDemo />,
      code: exampleSources["select/multiple"],
    },
    {
      id: "groups",
      title: "Groups and trailing counts",
      description: "Groups with labels and a separator, a count at the end of each row, and the small trigger.",
      render: <SelectGroupsDemo />,
      code: exampleSources["select/groups"],
    },
  ],
  anatomy: "const REGIONS = [\n  { label: \"Frankfurt (eu-central-1)\", value: \"fra1\" },\n  { label: \"Virginia (us-east-1)\", value: \"iad1\" },\n];\n\n<Select.Field name=\"region\">\n  <Select.Header>\n    <Select.Label>Region</Select.Label>\n  </Select.Header>\n  <Select.Root items={REGIONS}>\n    <Select.Trigger size=\"base\">\n      <Select.Value placeholder=\"Select a region\" />\n      <Select.Icon />\n    </Select.Trigger>\n    <Select.Portal>\n      <Select.Positioner alignItemWithTrigger>\n        <Select.Popup>\n          <Select.List>\n            {REGIONS.map((region) => (\n              <Select.Item key={region.value} value={region.value}>\n                <Select.ItemIndicator />\n                <Select.ItemText>{region.label}</Select.ItemText>\n              </Select.Item>\n            ))}\n          </Select.List>\n        </Select.Popup>\n      </Select.Positioner>\n    </Select.Portal>\n  </Select.Root>\n  <Select.Description>Helper text</Select.Description>\n</Select.Field>;",
  props: [
  {
    "part": "Field",
    "props": [
      {
        "name": "name",
        "type": "string",
        "description": "Passed to the hidden input."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "Renders a <fieldset disabled>, cascades to the trigger, and dims Label and Description. Prefer it over disabled on Root.",
        "default": "false"
      },
      {
        "name": "invalid",
        "type": "boolean",
        "description": "Destructive ring on the trigger; shows Error."
      },
      {
        "name": "validate, validationMode",
        "type": "Base UI",
        "description": "Forwarded to Base UI Field."
      }
    ]
  },
  {
    "part": "Root",
    "props": [
      {
        "name": "items",
        "type": "{ label, value }[] | Record<string, ReactNode>",
        "description": "Lets Value render the label; without it Value prints the raw value."
      },
      {
        "name": "value, defaultValue",
        "type": "Value | Value[] | null",
        "description": "An array when multiple is set."
      },
      {
        "name": "onValueChange",
        "type": "(value, eventDetails) => void",
        "description": ""
      },
      {
        "name": "multiple",
        "type": "boolean",
        "description": "Items toggle, the popup stays open, and the indicator becomes a checkbox. Mount items under the Mentha root, which ItemIndicator reads it from.",
        "default": "false"
      },
      {
        "name": "itemToStringValue",
        "type": "(item) => string",
        "description": "Needed for object values (form value, typeahead)."
      },
      {
        "name": "readOnly, disabled, required",
        "type": "boolean",
        "description": "readOnly keeps focus; the list opens for browsing, but nothing can be picked.",
        "default": "false"
      },
      {
        "name": "open, defaultOpen, onOpenChange",
        "type": "Base UI",
        "description": "Rarely needed."
      },
      {
        "name": "onOpenChangeComplete",
        "type": "(open) => void",
        "description": "Fires after the exit transition. Move focus or scroll here, not in onOpenChange or onValueChange: the exit undoes a focus move made earlier."
      }
    ]
  },
  {
    "part": "Trigger",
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
    "part": "Value",
    "props": [
      {
        "name": "placeholder",
        "type": "ReactNode",
        "description": "Shown while the value is null. Not clickable."
      },
      {
        "name": "children",
        "type": "(value) => ReactNode",
        "description": "Formats arrays and objects."
      }
    ]
  },
  {
    "part": "Positioner",
    "props": [
      {
        "name": "alignItemWithTrigger",
        "type": "boolean",
        "description": "Mentha default; Base UI's is true. Pass it on every plain value picker; leave it off when the popup is wider than the trigger or grouped. It overlaps the selected item with the trigger, ignores sideOffset, and caps the popup at 280px (change with max-h-* on Popup).",
        "default": "false"
      },
      {
        "name": "sideOffset",
        "type": "number",
        "description": "Dropdown layout only. Base UI falls back to the dropdown from alignItemWithTrigger on touch, with too little room, and under Safari pinch zoom.",
        "default": "6"
      },
      {
        "name": "side, align",
        "type": "Base UI",
        "description": "",
        "default": "\"bottom\""
      }
    ]
  },
  {
    "part": "Item",
    "props": [
      {
        "name": "value",
        "type": "unknown",
        "description": "value={null} clears the selection; add it to both items and the list.",
        "required": true
      },
      {
        "name": "label",
        "type": "string",
        "description": "Needed when value is an object or the children are not plain text."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "",
        "default": "false"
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
    "part": "Error",
    "props": [
      {
        "name": "match",
        "type": "boolean | keyof ValidityState",
        "description": "Renders only while it applies; bare match means whenever the field is invalid."
      }
    ]
  },
  {
    "part": "Shared by several parts",
    "props": [
      {
        "name": "icon",
        "type": "ReactNode",
        "description": "null drops it.",
        "default": "<SquareInfo />"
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
      "part": "Label",
      "accepts": [
        "sr-only"
      ],
      "lookWith": []
    },
    {
      "part": "List",
      "accepts": [
        "max-h-*"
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
      "lookWith": []
    },
    {
      "part": "Separator",
      "accepts": [
        "py-*"
      ],
      "lookWith": []
    }
  ]
},
  accessibility: [
  "Label is a <div> wired through aria-labelledby; clicking it focuses the trigger without opening. Without a Label, put aria-label on Trigger. Typing a letter highlights the matching item, or selects it while closed."
],
  gotchas: [
  "For object values, add itemToStringValue on Root and label on each Item.",
  "No bottom sheet: the popup stays a popup on touch.",
  "List scrolls on its own with a hidden scrollbar; never wrap it or its items in a ScrollArea.",
  "Groups: Group > GroupLabel + Item… inside List, with a Separator between groups, not inside them.",
  "Items end in a 32px collapsing spacer, not padding: a label that would truncate takes that room first.",
  "Leading icon in Trigger: a 16px currentColor <svg> as its first child.",
  "Leading content in items goes between ItemIndicator and ItemText; the item spaces children 8px and sizes a direct <svg>. No wrapper <span> and no margins on row children, including inside your own components (mentha/no-list-child-spacing sees only direct JSX children).",
  "The indicator, a leading <svg>, and ItemEnd align to the label's first line; an Avatar centers on the row. A two-line option is a stacked span inside ItemText: <span className=\"flex min-w-0 flex-col items-start\"><span className=\"truncate\">{name}</span><span className=\"truncate text-13-regular text-text-main-weak\">{detail}</span></span>. There is no ItemDescription.",
  "multiple needs a Value function child to format the array: <Select.Value>{(value: string[]) => value.length ? ${value.length} selected: \"Select languages\"}</Select.Value>.",
  "Select does not search, filter, load async, or render chips; use Combobox."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks follow select-<part> (no bare select: Root and Portal render nothing), plus select-separator-line, select-description-icon/-text, select-error-icon/-text. Trigger has data-popup-open, data-disabled, data-readonly, data-invalid, data-placeholder, data-size, and data-surface. Positioner and Popup have data-side; data-side=\"none\" means alignItemWithTrigger placed the list over the trigger. Item has data-selected, data-highlighted, and data-disabled. The popup is portaled to body, so a selector starting at select-field cannot reach it; give the Popup your own className. select-error stays in the DOM while hidden; style select-error-text."
  }
],
})
