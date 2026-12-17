import { TabsPlayground } from "@/components/playgrounds/tabs"
import { TabsSegmentedDemo } from "@/components/examples/tabs/segmented"
import { TabsWithIconsDemo } from "@/components/examples/tabs/with-icons"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "tabs",
  title: "Tabs",
  description:
    'A horizontal tab strip with one panel visible at a time, in two looks: `variant="underline"` (default) has a 1px underline that slides to the active tab; `variant="segmented"` puts the tabs in a gray track with a raised card under the active tab. Both are real tabs ( `tablist` , `tab` , `tabpanel` ).',
  group: "Components",
  playground: <TabsPlayground />,
  examples: [
    {
      id: "segmented",
      title: "Segmented",
      description:
        '`variant="segmented"` puts the tabs in a gray track, with a raised card under the active one.',
      render: <TabsSegmentedDemo />,
      code: exampleSources["tabs/segmented"],
    },
    {
      id: "with-icons",
      title: "With icons",
      description:
        "An `<svg>` before the label is sized to 16px and follows the label color.",
      render: <TabsWithIconsDemo />,
      code: exampleSources["tabs/with-icons"],
    },
  ],
  anatomy: `<Tabs defaultValue="overview">
  <TabsList aria-label="Workspace sections">
    <TabsTab value="overview">Overview</TabsTab>
    <TabsTab value="projects">Projects</TabsTab>
    <TabsTab value="settings">Settings</TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="overview">Workspace stats and recent activity.</TabsPanel>
  <TabsPanel value="projects">Milestones, deadlines, and owners.</TabsPanel>
  <TabsPanel value="settings">Profile and workspace preferences.</TabsPanel>
</Tabs>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "variant",
          type: '"underline" | "segmented"',
          default: '"underline"',
          description:
            "Picks the look for this Root only. Nested Tabs keep their own variant.",
        },
        {
          name: "defaultValue",
          type: "string | number",
          default: "0",
          description:
            "The default is an index, so with string values always set `defaultValue` or `value` .",
        },
        {
          name: "value",
          type: "string | number | null",
          description: "The controlled active tab. `null` means no tab is active.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "",
        },
        {
          name: "orientation",
          type: "never",
          description: "Removed. Horizontal only; passing it is a type error.",
        },
      ],
    },
    {
      part: "List",
      props: [
        {
          name: "aria-label",
          required: true,
          type: "string",
          description:
            "Required in practice, not by type: the list has no visible label.",
        },
        {
          name: "activateOnFocus",
          type: "boolean",
          default: "false",
          description:
            "The arrow keys move focus; Enter or Space activates. Set `true` to activate a tab as soon as it gets focus.",
        },
        {
          name: "loopFocus",
          type: "boolean",
          default: "true",
          description: "",
        },
      ],
    },
    {
      part: "Tab",
      props: [
        {
          name: "value",
          required: true,
          type: "string | number",
          description: "",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "Stays focusable, cannot activate, dims to 50%. If the first tab is disabled, set `defaultValue` to an enabled one: server rendering does not skip it.",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "The Base UI render prop. Add `nativeButton={false}` when it does not render a ` ` .",
        },
      ],
    },
    {
      part: "Panel",
      props: [
        {
          name: "value",
          required: true,
          type: "string | number",
          description: "Must match a `Tab` value.",
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description:
            "Without it, hidden panels unmount and their inputs and state reset on tab switch.",
        },
      ],
    },
  ],
  lintContract: {
    intro:
      "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: [
          "w-*",
          "min-w-*",
          "max-w-*",
          "h-*",
          "min-h-*",
          "max-h-*",
          "m-*",
          "order-*",
          "self-*",
          "col-*",
        ],
        lookWith: ["variant"],
      },
      {
        part: "List",
        accepts: ["m-*", "order-*", "self-*", "col-*", "justify-*"],
        lookWith: [""],
      },
      {
        part: "Panel",
        accepts: [
          "pt-*",
          "min-h-*",
          "flex",
          "flex-col",
          "flex-row",
          "grid",
          "grid-cols-*",
          "gap-*",
        ],
        lookWith: [""],
      },
    ],
  },
  keys: [
    {
      keys: "← / →",
      action: "Moves focus to the previous or next tab, wrapping at the ends",
    },
    { keys: "Home / End", action: "Moves focus to the first or last tab" },
    { keys: "Enter / Space", action: "Activates the focused tab" },
  ],
  accessibility: [
    "Both looks use real `tablist`, `tab`, and `tabpanel` roles with arrow-key, Home, and End navigation.",
    "The list has no visible label, so pass a required `aria-label`.",
    "Disabled tabs stay focusable, cannot activate, and dim to 50%.",
  ],
  gotchas: [
    "Tab children are inline text plus an optional leading `<svg>`, never block elements. Rich titles (text with `<code>`, `<strong>`, or a count badge) keep their spaces.",
    "No vertical layout, count or close slots, or overflow menu; long lists scroll horizontally.",
    'The segmented look is `variant="segmented"`, not `SegmentedControl`, which is a radio group with no panels.',
    "`Indicator` uses physical `left-0` and `translate-x` on purpose and is correct in right-to-left layouts; don't override it with `start-0`.",
    "The `--tabs-*` custom properties on `Root` are internal, not a public API; don't set them.",
  ],
  stylingHooks: [
    {
      name: "data-component-item",
      description:
        "`tabs`, `tabs-scroll-area` (the wrapper that takes `List`'s `className`), `tabs-list`, `tabs-tab`, `tabs-tab-label`, `tabs-indicator`, `tabs-panel`, and `tabs-panel-label` (a panel heading rendered only for print). A part given `render` skips its value.",
    },
    {
      name: "State attributes",
      description:
        "Pair them with the states Base UI writes: `data-active` and `data-disabled` on the tab, `data-hidden` on a `keepMounted` panel that is not shown. Put state selectors on the tab, not the label: `[data-component-item=\"tabs-tab\"][data-active] [data-component-item=\"tabs-tab-label\"]`. Nested tabs match both levels, so scope with child combinators. `Indicator` keeps the HTML `hidden` attribute until it measures the active tab; setting `display` on it shows an unplaced bar.",
    },
  ],
  patterns: [
    {
      title: "Controlled, with the value in React state",
      description:
        "To sync it to a URL parameter, read and write the parameter instead of `useState`:",
      code: `"use client";
const [tab, setTab] = useState("overview");
<Tabs onValueChange={(v) => setTab(String(v))} value={tab}>
  …
</Tabs>;`,
    },
    {
      title: "Docs switcher with icons",
      code: `<Tabs defaultValue="npm" variant="segmented">
  <TabsList aria-label="Package manager">
    <TabsTab value="npm">
      <NpmIcon />
      npm
    </TabsTab>
    <TabsTab value="pnpm">pnpm</TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="npm">…</TabsPanel>
  <TabsPanel value="pnpm">…</TabsPanel>
</Tabs>`,
    },
    {
      title: "Keep form state across tabs",
      code: `<TabsPanel keepMounted value="billing">
  <BillingForm />
</TabsPanel>`,
    },
  ],
})
