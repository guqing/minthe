import { PopoverPlayground } from "@/components/playgrounds/popover"
import PopoverRenameExample from "@/components/examples/popover/rename"
import PopoverSettingsExample from "@/components/examples/popover/settings"
import PopoverStatusExample from "@/components/examples/popover/status"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "popover",
  title: "Popover",
  description:
    "Anchored, non-modal panel for mixed content (fields, switches, buttons) that points at the control that opened it.",
  group: "Components",
  playground: <PopoverPlayground />,
  examples: [
    {
      id: "rename",
      title: "Form",
      description:
        "A small form anchored to its trigger. Fields take `surface={2}` inside the popup.",
      render: <PopoverRenameExample />,
      code: exampleSources["popover/rename"],
    },
    {
      id: "settings",
      title: "Settings",
      description:
        "A popup of switches that apply right away, so it needs no footer.",
      render: <PopoverSettingsExample />,
      code: exampleSources["popover/settings"],
    },
    {
      id: "status",
      title: "Without a title",
      description:
        "A popup without a `Popover.Title` needs an `aria-label` . This one opens toward the inline end of an icon button.",
      render: <PopoverStatusExample />,
      code: exampleSources["popover/status"],
    },
  ],
  anatomy: "import { Popover, PopoverClose, PopoverDescription, PopoverFooter, PopoverHeader, PopoverPopup, PopoverPortal, PopoverPositioner, PopoverTitle, PopoverTrigger } from \"@minthe-ui/ui/popover\";\n<Popover>\n  <PopoverTrigger\n    render={\n      <Button size=\"base\" variant=\"secondary\">\n        Rename page\n      </Button>\n    }\n  />\n  <PopoverPortal>\n    <PopoverPositioner align=\"start\">\n      <PopoverPopup className=\"w-80\">\n        <PopoverHeader>\n          <PopoverTitle>Rename page</PopoverTitle>\n          <PopoverDescription>\n            The slug updates with the title.\n          </PopoverDescription>\n        </PopoverHeader>\n        <Input.Root name=\"title\">\n          <Input.Header>\n            <Input.Label>Title</Input.Label>\n          </Input.Header>\n          <Input.Group size=\"base\" surface={2}>\n            <Input.Control defaultValue=\"Getting started\" />\n          </Input.Group>\n        </Input.Root>\n        <PopoverFooter>\n          <PopoverClose\n            render={\n              <Button size=\"small\" variant=\"secondary\">\n                Cancel\n              </Button>\n            }\n          />\n          <PopoverClose\n            render={\n              <Button size=\"small\" variant=\"primary\">\n                Save\n              </Button>\n            }\n          />\n        </PopoverFooter>\n      </PopoverPopup>\n    </PopoverPositioner>\n  </PopoverPortal>\n</Popover>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "open, defaultOpen",
          type: "boolean",
          default: "Default false",
          description: "",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "",
        },
        {
          name: "modal",
          type: "boolean | \"trap-focus\"",
          default: "Default false",
          description: "`true` blocks outside interaction; add ` ` first inside `Portal` . `\"trap-focus\"` traps focus without blocking outside pointer events.",
        },
      ],
    },
    {
      part: "Trigger",
      props: [
        {
          name: "nativeButton",
          type: "boolean",
          default: "Default true",
          description: "Set `false` only when `render` is not a ` ` .",
        },
        {
          name: "openOnHover",
          type: "boolean",
          default: "Default false",
          description: "Adds hover to click and tap. Only for a read-only preview such as a profile card; a popover with fields or actions opens on click only, and plain text belongs in a Tooltip.",
        },
        {
          name: "delay, closeDelay",
          type: "number",
          default: "Default 300",
          description: "In milliseconds, with `openOnHover` only. `closeDelay` defaults to `0` .",
        },
      ],
    },
    {
      part: "Positioner",
      props: [
        {
          name: "side",
          type: "\"top\" | \"bottom\" | \"left\" | \"right\" | \"inline-start\" | \"inline-end\"",
          default: "Default \"bottom\"",
          description: "Prefer `inline-*` for RTL.",
        },
        {
          name: "align",
          type: "\"start\" | \"center\" | \"end\"",
          default: "Default \"center\"",
          description: "",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "Default 6",
          description: "Base UI: `0` .",
        },
        {
          name: "anchor",
          type: "Element | VirtualElement | RefObject<Element | null> | function | null",
          description: "Anchors the popup somewhere other than the trigger.",
        },
      ],
    },
    {
      part: "Popup",
      props: [
        {
          name: "aria-label",
          type: "string",
          description: "Required when there is no `Title` .",
        },
        {
          name: "initialFocus, finalFocus",
          type: "boolean | RefObject<HTMLElement | null> | function",
          description: "Defaults: the first tabbable element (the popup itself on touch), then the trigger on close. Override `finalFocus` only when the trigger is gone.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          default: "Trigger",
          required: true,
          description: "Required in practice, not by type: a ` ` .",
        },
      ],
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Backdrop",
        accepts: ["z-*"],
        lookWith: [""],
      },
      {
        part: "Description",
        accepts: ["text-pretty", "text-balance"],
        lookWith: [""],
      },
      {
        part: "Footer",
        accepts: ["items-*", "justify-*", "flex-row", "flex-col", "flex-wrap", "gap-*"],
        lookWith: [""],
      },
      {
        part: "Header",
        accepts: ["items-*", "justify-*", "flex-row", "gap-*"],
        lookWith: [""],
      },
      {
        part: "Popup",
        accepts: ["w-*", "min-w-*", "max-w-*"],
        lookWith: [""],
      },
      {
        part: "Positioner",
        accepts: ["z-*"],
        lookWith: ["side", "align"],
      },
      {
        part: "Title",
        accepts: ["sr-only", "text-pretty", "text-balance"],
        lookWith: [""],
      },
      {
        part: "Trigger",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [""],
      },
    ],
  },
  stylingHooks: [
    {
      name: "Styling hooks",
      description: "Hooks follow `popover-<part-kebab>`. Trigger and Close keep `button` when you pass `render`; target the trigger through `data-popup-open`. The viewport gets `data-activation-direction` and `data-transitioning`. These parts portal into `document.body`, so select them globally, not under the trigger.",
    },
  ],
  gotchas: [
    "Children add no inset of their own: the popup pads once (12px) and spaces blocks 12px apart (`gap-3`).",
    "Long content scrolls inside the popup (capped by `--available-height` and `--available-width`); do not set `overflow` or `max-h`.",
    "No mobile fallback: the popup stays anchored on every viewport, unlike Menu and Drawer.",
    "Inside a Dialog or Drawer, the popover opens above the overlay with no Backdrop, `z-*`, or `container`.",
    "Multiple or detached triggers use Base UI's `createHandle()` and `handle` props. Minthe's `Popover` does not re-export it: import it from `@base-ui/react/popover` and add that dependency yourself.",
  ],
  patterns: [
    {
      title: "Modal with backdrop",
      code: "import { Popover, PopoverBackdrop, PopoverPopup, PopoverPortal, PopoverPositioner, PopoverTrigger } from \"@minthe-ui/ui/popover\";\n<Popover modal>\n  <PopoverTrigger\n    render={\n      <Button size=\"base\" variant=\"secondary\">\n        Confirm domain\n      </Button>\n    }\n  />\n  <PopoverPortal>\n    <PopoverBackdrop />\n    <PopoverPositioner align=\"start\">\n      <PopoverPopup className=\"w-72\">…</PopoverPopup>\n    </PopoverPositioner>\n  </PopoverPortal>\n</Popover>",
    },
    {
      title: "Placement without a Title",
      code: "import { PopoverDescription, PopoverPopup, PopoverPositioner } from \"@minthe-ui/ui/popover\";\n<PopoverPositioner side=\"inline-end\">\n  <PopoverPopup aria-label=\"Site status\">\n    <PopoverDescription>Serving from docs.acme.com.</PopoverDescription>\n  </PopoverPopup>\n</PopoverPositioner>",
    },
  ],
})
