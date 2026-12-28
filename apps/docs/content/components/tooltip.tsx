import { TooltipPlayground } from "@/components/playgrounds/tooltip"
import TooltipToolbarExample from "@/components/examples/tooltip/toolbar"
import TooltipDescriptionExample from "@/components/examples/tooltip/description"
import TooltipInlineTermExample from "@/components/examples/tooltip/inline-term"
import TooltipLinkPreviewExample from "@/components/examples/tooltip/link-preview"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "tooltip",
  title: "Tooltip",
  description:
    "A label or hint that appears on hover or keyboard focus. By default it is visual only and never opens on touch; `type=\"description\"` makes the text the trigger's accessible description and lets a tap open it.",
  group: "Components",
  playground: <TooltipPlayground />,
  examples: [
    {
      id: "toolbar",
      title: "Toolbar with shortcuts",
      description:
        "Icon buttons share one `Tooltip.Provider` , so moving between them switches tooltips with no delay. Each button carries its own `aria-label` .",
      render: <TooltipToolbarExample />,
      code: exampleSources["tooltip/toolbar"],
    },
    {
      id: "description",
      title: "Title and description",
      description:
        "A `Tooltip.Title` and a one-sentence `Tooltip.Description` for a button whose effect is worth spelling out.",
      render: <TooltipDescriptionExample />,
      code: exampleSources["tooltip/description"],
    },
    {
      id: "inline-term",
      title: "Inline term",
      description:
        "A string trigger gets a dashed underline. With `type=\"description\"` , screen readers hear the tip, and a tap opens it.",
      render: <TooltipInlineTermExample />,
      code: exampleSources["tooltip/inline-term"],
    },
    {
      id: "link-preview",
      title: "Link preview",
      description:
        "`Tooltip.Link` shows where an external link goes before anyone clicks it, and opens it in a new tab.",
      render: <TooltipLinkPreviewExample />,
      code: exampleSources["tooltip/link-preview"],
    },
  ],
  anatomy: "import { Button } from \"@minthe-ui/ui/button\";\nimport { Tooltip, TooltipDescription, TooltipPopup, TooltipPortal, TooltipPositioner, TooltipProvider, TooltipTitle, TooltipTrigger } from \"@minthe-ui/ui/tooltip\";\n\n<TooltipProvider>\n  <Tooltip>\n    <TooltipTrigger\n      render={\n        <Button aria-label=\"Publish the draft\" size=\"base\" variant=\"secondary\">\n          Publish\n        </Button>\n      }\n    />\n    <TooltipPortal>\n      <TooltipPositioner>\n        <TooltipPopup>\n          <TooltipTitle>Publish the draft</TooltipTitle>\n          <TooltipDescription>\n            Everyone in the workspace gets view access.\n          </TooltipDescription>\n        </TooltipPopup>\n      </TooltipPositioner>\n    </TooltipPortal>\n  </Tooltip>\n</TooltipProvider>;",
  props: [
    {
      part: "Provider",
      props: [
        {
          name: "delay, closeDelay, timeout",
          type: "number",
          description: "`timeout` defaults to `400` : within that many milliseconds, the next sibling tooltip opens with no delay.",
        },
      ],
    },
    {
      part: "Root",
      props: [
        {
          name: "disabled",
          type: "boolean",
          default: "Default false",
          description: "Use it instead of rendering the tooltip under a flag.",
        },
        {
          name: "type",
          type: "\"label\" | \"description\"",
          default: "Default \"label\"",
          description: "`\"description\"` keeps the popup in the DOM, gives it `role=\"tooltip\"` , and points the trigger's `aria-describedby` at it. A tap opens or closes it (not on a link with `href` ), and a press outside closes it; both go through `onOpenChange` (reasons `\"trigger-press\"` , `\"outside-press\"` ), so `eventDetails.cancel()` blocks them. `Trigger` defaults `closeOnClick` to `false` here. Use it for inline terms and links whose tip adds information.",
        },
        {
          name: "disableHoverablePopup",
          type: "boolean",
          default: "Default false",
          description: "Closes as the pointer leaves the trigger. Set by `Link` ; pass it inside row titles, list items, and toolbars, where a lingering popup covers the next row. Never fake it with `pointer-events-none` or a delay.",
        },
      ],
    },
    {
      part: "Trigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "A ` ` or another Minthe component. The rendered element keeps its own look: no dashed underline, and `iconLeft`/`iconRight` are ignored.",
        },
        {
          name: "iconLeft, iconRight",
          type: "true | ReactNode",
          description: "`true` renders the built-in info glyph; an ` ` replaces it, and Tooltip sizes it to 16px and tints it. It never wraps alone. Without `render` only.",
        },
        {
          name: "delay",
          type: "number",
          default: "Default 150",
          description: "Base UI: `600` .",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "Default false",
          description: "A string trigger dims to 50% and drops hover.",
        },
      ],
    },
    {
      part: "Portal",
      props: [
        {
          name: "container",
          type: "Base UI",
          description: "Pass it when the tooltip must stay inside a scoped stacking context; otherwise it portals to ` ` .",
        },
      ],
    },
    {
      part: "Positioner",
      props: [
        {
          name: "sideOffset",
          type: "number",
          default: "Default 6",
          description: "Base UI: `0` .",
        },
        {
          name: "side",
          type: "\"top\" | \"bottom\" | \"left\" | \"right\" | \"inline-start\" | \"inline-end\"",
          default: "Default \"top\"",
          description: "",
        },
        {
          name: "align",
          type: "\"start\" | \"center\" | \"end\"",
          default: "Default \"center\"",
          description: "",
        },
      ],
    },
    {
      part: "Title",
      props: [
        {
          name: "shortcut",
          type: "ReactNode",
          description: "Renders after the text. It is `aria-hidden` and hidden on touch devices. Use a ` ` with no `surface` (the popup sets the key fill), and put `aria-keyshortcuts` on the trigger.",
        },
      ],
    },
    {
      part: "Link",
      props: [
        {
          name: "href",
          type: "string",
          required: true,
          description: "The popup shows it without `https?://` and the trailing `/` , truncated in the middle. Always a new tab with `rel=\"noopener\"` ; the preview cannot be hovered.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "Default false",
          description: "Drops `href` , adds `role=\"link\"` and `aria-disabled` , and dims the link.",
        },
        {
          name: "iconLeft, iconRight",
          type: "true | ReactNode",
          description: "Same as on `Trigger` .",
        },
      ],
    },
    {
      part: "Info",
      props: [
        {
          name: "children",
          type: "string",
          required: true,
          description: "The tooltip text and the button's `aria-label` . No `className` .",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "Default false",
          description: "A disabled field Root or Field already disables it through ` ` . Inside Radio, or next to a disabled `Checkbox.Root` in an enabled Field, pass it yourself.",
        },
      ],
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Description",
        accepts: ["text-start", "text-end", "text-center", "whitespace-*", "hyphens-*"],
        lookWith: [""],
      },
      {
        part: "Link",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [""],
      },
      {
        part: "Popup",
        accepts: ["max-w-*"],
        lookWith: [""],
      },
      {
        part: "Positioner",
        accepts: ["z-*"],
        lookWith: ["side", "align"],
      },
      {
        part: "Title",
        accepts: ["text-start", "text-end", "text-center", "whitespace-*", "hyphens-*"],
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
      description: "Hooks follow `tooltip-<part-kebab>`, plus `tooltip-trigger-label`, `tooltip-trigger-icon`, `tooltip-link-icon`, and `tooltip-info-icon`. `Trigger` gets `tooltip-trigger` only without `render`. `Link` and `Info` popups reuse `tooltip-popup`; target the link preview with `[data-component-item=\"tooltip-popup\"]:has([data-component-item=\"tooltip-link-icon\"])`. A disabled trigger or link gets `data-trigger-disabled`; a disabled info button matches `:disabled`. Popups portal to `<body>`, so selectors scoped to an ancestor of the trigger do not reach them.",
    },
  ],
  gotchas: [
    "Put information that matters in inline text or a `Popover`, not only in the tooltip.",
    "A `Link` as `render` keeps its underline and its own icons. For a docs link with a tip, use `Trigger render={<Link …/>}` inside `Root type=\"description\"`, not `Tooltip.Link`.",
    "In a toolbar or group, wrap the buttons in one `Tooltip.Provider` (one `Root` per button) so neighbors switch instantly.",
    "Popup width is content-driven and capped at 230px. Do not add width classes for short labels.",
    "A string trigger takes `--link-text`, `--link-stroke`, and `--link-icon` like `Link`, so inside `Alert.Root` it recolors with the alert. Do not add `text-*` classes to match.",
    "For the info glyph next to a field label, use `Tooltip.Info` inside the field's `Header`; do not rebuild it with `Tooltip.Trigger iconRight`.",
  ],
  patterns: [
    {
      title: "Inline term with an info glyph, described for screen readers and tappable on touch",
      code: "import { Tooltip, TooltipDescription, TooltipPopup, TooltipPortal, TooltipPositioner, TooltipTrigger } from \"@minthe-ui/ui/tooltip\";\n<p className=\"text-15-regular text-text-main-base\">\n  Functions wake up after a{\" \"}\n  <Tooltip type=\"description\">\n    <TooltipTrigger iconLeft>cold start</TooltipTrigger>\n    <TooltipPortal>\n      <TooltipPositioner>\n        <TooltipPopup>\n          <TooltipDescription>\n            The delay before an idle function answers its first request.\n          </TooltipDescription>\n        </TooltipPopup>\n      </TooltipPositioner>\n    </TooltipPortal>\n  </Tooltip>\n  .\n</p>",
    },
    {
      title: "External link preview",
      code: "import { TooltipLink } from \"@minthe-ui/ui/tooltip\";\n<TooltipLink href=\"https://example.com/docs\" iconRight>the docs</TooltipLink>\n<TooltipLink disabled href=\"https://example.com/pricing\">pricing page</TooltipLink>",
    },
    {
      title: "Tip on a docs link (the link keeps its look and icons)",
      code: "import { Tooltip, TooltipDescription, TooltipPopup, TooltipPortal, TooltipPositioner, TooltipTrigger } from \"@minthe-ui/ui/tooltip\";\n<Tooltip type=\"description\">\n  <TooltipTrigger render={<Link href=\"/limits\" />}>\n    rate limits\n  </TooltipTrigger>\n  <TooltipPortal>\n    <TooltipPositioner>\n      <TooltipPopup>\n        <TooltipDescription>\n          Each key can send 100 requests per minute.\n        </TooltipDescription>\n      </TooltipPopup>\n    </TooltipPositioner>\n  </TooltipPortal>\n</Tooltip>",
    },
  ],
})
