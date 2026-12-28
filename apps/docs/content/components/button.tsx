import { ButtonPlayground } from "@/components/playgrounds/button"
import VariantsExample from "@/components/examples/button/variants"
import SizesAndIconsExample from "@/components/examples/button/sizes-and-icons"
import LoadingExample from "@/components/examples/button/loading"
import ShortcutExample from "@/components/examples/button/shortcut"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "button",
  title: "Button",
  description: "The only button component: a label, optional icon slots, an optional `Kbd` shortcut, and a built-in loading spinner.",
  group: "Components",
  playground: <ButtonPlayground />,
  examples: [
    {
      id: "variants",
      title: "Variants",
      description: "Six variants, from the one primary action on a screen to quiet ghost buttons in a toolbar.",
      render: <VariantsExample />,
      code: exampleSources["button/variants"],
    },
    {
      id: "sizes-and-icons",
      title: "Sizes and icons",
      description: "Two sizes, icons on either side, and a square icon-only shape that needs an `aria-label`.",
      render: <SizesAndIconsExample />,
      code: exampleSources["button/sizes-and-icons"],
    },
    {
      id: "loading",
      title: "Loading",
      description: "`loading` blocks clicks, keeps focus, and crossfades a spinner over the label for at least 400ms.",
      render: <LoadingExample />,
      code: exampleSources["button/loading"],
    },
    {
      id: "shortcut",
      title: "Shortcut",
      description: "A `Kbd` in the shortcut slot. It only shows the key: bind the shortcut yourself and add `aria-keyshortcuts`.",
      render: <ShortcutExample />,
      code: exampleSources["button/shortcut"],
    },
  ],
  anatomy: "import { Button } from \"@minthe-ui/ui/button\";\nimport { Kbd } from \"@minthe-ui/ui/kbd\";\nimport { Plus, X } from \"lucide-react\";\n\n<Button size=\"base\" variant=\"primary\">Publish</Button>\n<Button iconLeft={<Plus />} size=\"base\" variant=\"secondary\">New page</Button>\n<Button aria-label=\"Close\" iconLeft={<X />} shape=\"square\" size=\"small\" variant=\"ghost\" />\n<Button aria-keyshortcuts=\"Meta+S\" shortcut={<Kbd meta>S</Kbd>} size=\"base\" variant=\"primary\">Save</Button>",
  props: [
    {
      part: "Button",
      props: [
        {
          name: "variant",
          required: true,
          type: "\"primary\" | \"secondary\" | \"tertiary\" | \"ghost\" | \"brand\" | \"destructive\"",
          description: "No default.",
        },
        {
          name: "size",
          required: true,
          type: "\"base\" | \"small\"",
          description: "No default. 32px or 28px tall.",
        },
        {
          name: "shape",
          type: "\"default\" | \"square\"",
          default: "\"default\"",
          description: "`\"square\"` sets width to height and drops padding. Add `aria-label`.",
        },
        {
          name: "iconLeft, iconRight",
          type: "ReactNode",
          description: "A 16px `currentColor` SVG. Button sizes and tints it.",
        },
        {
          name: "shortcut",
          type: "ReactNode",
          description: "A `<Kbd>`, paired with `aria-keyshortcuts`. Rendered `aria-hidden`, hidden on touch. Leave the Kbd `surface` unset: the variant picks the key fill.",
        },
        {
          name: "loading",
          type: "boolean",
          default: "undefined",
          description: "Sets `aria-busy`, disables clicks but keeps focus, crossfades the spinner, announces \"Loading\". Pass it, even `false`, on any button that can ever load.",
        },
        {
          name: "active",
          type: "boolean",
          default: "false",
          description: "Visual selected look only (`data-active`). `ghost` takes the `tertiary` fill.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "50% opacity, no hover.",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "Set it only to render a link or another non-button element, with `nativeButton={false}`. Overlay triggers work the other way round: `<Menu.Trigger render={<Button … />} />`.",
        },
        {
          name: "nativeButton",
          type: "boolean",
          default: "true",
          description: "`false` whenever `render` is not a `<button>`.",
        },
        {
          name: "focusableWhenDisabled",
          type: "never",
          description: "Omitted from the type. Button sets it from `loading`; forcing it breaks focus while loading.",
        },
      ],
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"button\"",
      description: "The `<button>` or the `render` element. `data-variant` holds the variant.",
    },
    {
      name: "data-component-item=\"button-label\"",
      description: "The label span.",
    },
    {
      name: "data-active, data-loading, data-disabled, data-popup-open",
      description: "States. `data-loading` tracks the visible spinner, and `data-disabled` is also set while loading, so pair with `:not([aria-busy])`.",
    },
    {
      name: "[data-component-item=\"button\"] > svg / > span > svg",
      description: "Icons are its `<svg>` children, or sit inside the crossfade span while `loading` is set. The shortcut keeps `kbd` and the spinner `spinner`; scope them under `button`.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Button",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*", "justify-start", "tabular-nums", "cursor-*", "touch-none", "after:absolute", "after:-inset-*", "after:inset-*", "after:select-none"],
        lookWith: ["variant", "size", "shape"],
      },
    ],
  },
  accessibility: [
    "Icon-only button: `aria-label` on the Button; the SVG is `aria-hidden`.",
    "`shortcut` is decoration and binds no key: add `aria-keyshortcuts` and bind the key yourself.",
    "`active` is visual only: add `aria-pressed` for a toggle or `aria-current` for a nav item.",
  ],
  gotchas: [
    "Pass the icon bare (`iconLeft={<Plus />}`). Button forces `size-4` and tints it per variant, so size and color classes fight it.",
    "`loading` already disables: never write `disabled={pending || …}`. `disabled` plus `loading` makes the button unfocusable, so a keyboard submit drops focus to `<body>`. Keep `disabled` for validation state.",
    "Write `loading={pending}` from the first render, never `loading={pending || undefined}`. The live region renders only when `loading` is passed, and a screen reader announces it only if it existed before the text changed.",
    "The spinner stays at least 400ms once shown, and `data-loading` tracks the visible spinner, not the prop.",
    "Show async work with `loading`, never a `Spinner` in an icon slot: `loading` owns the crossfade, the 400ms minimum, and focus.",
    "A navigating button is `render={<NextLink href=\"…\" />} nativeButton={false}`. It is an `<a>`, so it already has the pointer cursor. Never pass `Link` as `render` (two styled elements stack).",
    "As an overlay trigger, always `render={<Button size variant />}` on `*.Trigger` and `*.Close`, never a bare icon or `div`. The open look comes from `data-popup-open`.",
    "Never put a Button inside a `<label>`: the label forwards clicks to its control and the button text joins the field's name.",
    "For mutually exclusive choices use `SegmentedControl` or `Tabs`, not several `active` buttons.",
    "`iconLeft`/`iconRight` mirror under `dir=\"rtl\"`; directional icons still need `rtl:rotate-180`.",
    "There is no `IconButton`, `LinkButton`, `ToggleButton`, or `width` prop.",
  ],
  patterns: [
    {
      title: "Loading and disabled are separate states",
      description: "`loading` means a request is in flight; `disabled` means the form is not valid.",
      code: "// wrong: pending drives both props; focus is lost on keyboard submit\n<Button disabled={pending || !email} loading={pending} size=\"base\" variant=\"primary\">Save</Button>\n// correct: loading = request in flight, disabled = form not valid\n<Button disabled={!email} loading={pending} size=\"base\" variant=\"primary\">Save</Button>",
    },
    {
      title: "Overlay trigger and close",
      description: "Render a Button inside overlay triggers and close parts so they keep their states, ARIA, and tab stop.",
      code: "<DialogTrigger render={<Button size=\"base\" variant=\"secondary\">Rename</Button>} />\n<DialogClose render={<Button size=\"base\" variant=\"secondary\">Cancel</Button>} />\n<TooltipTrigger render={<Button aria-label=\"Add\" iconLeft={<Plus />} shape=\"square\" size=\"small\" variant=\"ghost\" />} />",
    },
    {
      title: "Toggle in a row",
      description: "`active` is visual only; pair it with `aria-pressed` for a toggle.",
      code: "\"use client\";\n<Button\n  active={view === \"code\"}\n  aria-pressed={view === \"code\"}\n  onClick={() => setView(\"code\")}\n  size=\"small\"\n  variant=\"ghost\"\n>\n  Code\n</Button>;",
    },
  ],
})
