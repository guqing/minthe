import { InputPlayground } from "@/components/playgrounds/input"
import { InputLabeledDemo } from "@/components/examples/input/labeled"
import { InputValidationDemo } from "@/components/examples/input/validation"
import { InputSearchDemo } from "@/components/examples/input/search"
import { InputPasswordDemo } from "@/components/examples/input/password"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "input",
  title: "Input",
  description: "Single-line text field built on Base UI Field and Input: a label row, a boxed control with optional addons, a suffix icon or Kbd shortcut, and helper text that swaps to an error.",
  group: "Components",
  playground: <InputPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Label and description",
      description: "Input.Optional marks the field as optional, Tooltip.Info adds a hint, and Input.Description sits under the field.",
      render: <InputLabeledDemo />,
      code: exampleSources["input/labeled"],
    },
    {
      id: "validation",
      title: "Validation",
      description: "Native validation on blur. The error replaces the helper text, and screen readers still hear both.",
      render: <InputValidationDemo />,
      code: exampleSources["input/validation"],
    },
    {
      id: "search",
      title: "Search with a shortcut",
      description: "A Kbd hint at the end of a search field. Announce the shortcut with aria-keyshortcuts on the control.",
      render: <InputSearchDemo />,
      code: exampleSources["input/search"],
    },
    {
      id: "password",
      title: "Password toggle",
      description: "An Input.Action inside the suffix shows and hides the password.",
      render: <InputPasswordDemo />,
      code: exampleSources["input/password"],
    },
  ],
  anatomy: "import { Input } from \"@mintlify/mentha/input\";\nimport { Tooltip } from \"@mintlify/mentha/tooltip\";\n\n<Tooltip.Provider>\n  <Input.Root className=\"w-72\" name=\"site\">\n    <Input.Header>\n      <Input.Label>\n        Site URL\n        <Input.Optional>(Optional)</Input.Optional>\n      </Input.Label>\n      <Tooltip.Info>Public address of your site</Tooltip.Info>\n    </Input.Header>\n    <Input.Group size=\"base\">\n      <Input.Addon side=\"start\">https://</Input.Addon>\n      <Input.Control autoComplete=\"url\" placeholder=\"docs.acme.com\" />\n    </Input.Group>\n    <Input.Description>Helper text</Input.Description>\n    <Input.Error match>Enter a value to continue.</Input.Error>\n  </Input.Root>\n</Tooltip.Provider>;",
  props: [
  {
    "part": "Root",
    "props": [
      {
        "name": "name",
        "type": "string",
        "description": "Wins over name on Control."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "Renders a <fieldset disabled>, so Control, Action, and Tooltip.Info disable natively.",
        "default": "false"
      },
      {
        "name": "invalid",
        "type": "boolean",
        "description": "Forces the error state, for example from an external form library."
      },
      {
        "name": "validate",
        "type": "(value, formValues) => string | string[] | null | Promise",
        "description": ""
      },
      {
        "name": "validationMode",
        "type": "\"onSubmit\" | \"onBlur\" | \"onChange\"",
        "description": "",
        "default": "\"onSubmit\""
      },
      {
        "name": "render",
        "type": "ReactElement | function",
        "description": "Defaults to the that carries disabled. Do not override."
      }
    ]
  },
  {
    "part": "Group",
    "props": [
      {
        "name": "size",
        "type": "\"base\" | \"small\"",
        "description": "Control height: 32px or 28px. No default, so leaving it out is a type error.",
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
    "part": "Control",
    "props": [
      {
        "name": "value, defaultValue",
        "type": "string",
        "description": ""
      },
      {
        "name": "onValueChange",
        "type": "(value: string, eventDetails) => void",
        "description": "Use it or native onChange, not both."
      },
      {
        "name": "readOnly",
        "type": "boolean",
        "description": "Native. Mentha adds no read-only styling: the box keeps its hover and focus ring and the text stays selectable."
      },
      {
        "name": "type, placeholder, required, autoComplete, aria-keyshortcuts",
        "type": "native",
        "description": "Passed to the."
      }
    ]
  },
  {
    "part": "Addon",
    "props": [
      {
        "name": "side",
        "type": "\"start\" | \"end\"",
        "description": "Logical: \"start\" is on the right in RTL.",
        "required": true
      }
    ]
  },
  {
    "part": "Action",
    "props": [
      {
        "name": "aria-label, aria-pressed, onClick",
        "type": "native",
        "description": "Preset to type=\"button\"."
      }
    ]
  },
  {
    "part": "Description",
    "props": [
      {
        "name": "icon",
        "type": "ReactNode",
        "description": "null drops the default icon.",
        "default": "<SquareInfo />"
      }
    ]
  },
  {
    "part": "Error",
    "props": [
      {
        "name": "match",
        "type": "boolean | keyof ValidityState",
        "description": "Unmounts unless it applies. Pair a bare match with invalid on Root."
      },
      {
        "name": "icon",
        "type": "ReactNode",
        "description": "null drops the default icon.",
        "default": "<SquareInfo />"
      }
    ]
  }
],
  lintContract: {
  "intro": "Each part checks its className against this table. Anything else fails, and the message names what to change.",
  "rows": [
    {
      "part": "Root",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "m-*",
        "order-*",
        "self-*",
        "col-*"
      ],
      "lookWith": [
        "validationMode"
      ]
    },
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
      "part": "Suffix",
      "accepts": [
        "gap-*"
      ],
      "lookWith": []
    }
  ]
},
  accessibility: [
  "Base UI Field wires the label, description, and error to the <input>. Error is role=\"alert\", read with an \"Error:\" prefix. Description hides while an Error shows but stays in aria-describedby, so keep it mounted. Shortcut is aria-hidden; announce the key with aria-keyshortcuts on Control."
],
  gotchas: [
  "Errors show after blur or submit: with native validity use required on Control, match=\"valueMissing\" on Error, and validationMode=\"onBlur\" on Root. With an external library, derive invalid from a touched flag set in onBlur, not from the live value.",
  "A clear button is <Input.Action aria-label=\"Clear\"> inside Suffix, rendered only while the value is non-empty.",
  "Bare icons in Suffix are decorative; anything clickable goes in Input.Action with aria-label. The slot sizes and colors a 16px currentColor SVG.",
  "Shortcut hides on touch devices. Addon and Shortcut focus the control on mouse down.",
  "Leave surface off a Kbd inside Shortcut: Group picks the Kbd fill from its own surface, and the prop overrides it.",
  "There are no loading, prefixIcon, clear, or suggestions props. Put a Spinner in Suffix; compose with Popover or Menu for results.",
  "iPhone Safari zooms into 14px fields on focus. IosInputZoomScript stops it but caps pinch zoom in WKWebView browsers, so treat it as opt-in (see [setup.md](https://www.mintlify.design/agents/setup.md))."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks follow input-<part> (input on Root), plus input-description-icon, input-description-text, input-error-icon, and input-error-text. The -icon hooks sit only on the default icon. Root carries data-input-field. Root, Label, Control, Description, and input-error-text carry Base UI's field state (data-disabled, data-invalid, data-focused, data-filled, data-dirty, data-touched). Group has no field state, so style the box through Root: [data-component-item=\"input\"][data-focused] [data-component-item=\"input-group\"]; its focus ring is on::after. Group has data-size and data-surface; Addon has data-input-addon=\"start|end\"."
  }
],
})
