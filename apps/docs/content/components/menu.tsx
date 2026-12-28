import { MenuPlayground } from "@/components/playgrounds/menu"
import MenuPageActionsExample from "@/components/examples/menu/page-actions"
import MenuViewOptionsExample from "@/components/examples/menu/view-options"
import MenuSortExample from "@/components/examples/menu/sort"
import MenuSubmenuExample from "@/components/examples/menu/submenu"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "menu",
  title: "Menu",
  description:
    "Dropdown of actions (plus checkbox and radio settings) opened from a trigger button; below 640px it becomes a bottom sheet.",
  group: "Components",
  playground: <MenuPlayground />,
  examples: [
    {
      id: "page-actions",
      title: "Icons and shortcuts",
      description:
        "Items take a leading icon and a `Menu.ItemShortcut` at the end.",
      render: <MenuPageActionsExample />,
      code: exampleSources["menu/page-actions"],
    },
    {
      id: "view-options",
      title: "Checkbox items",
      description:
        "Checkbox items stay open on toggle. Draw them as a switch or as a check mark at the end.",
      render: <MenuViewOptionsExample />,
      code: exampleSources["menu/view-options"],
    },
    {
      id: "sort",
      title: "Radio items with descriptions",
      description:
        "A radio group picks one value. Each option can carry a second line.",
      render: <MenuSortExample />,
      code: exampleSources["menu/sort"],
    },
    {
      id: "submenu",
      title: "Submenu",
      description:
        "A submenu repeats `Menu.Portal` , `Menu.Positioner` , and `Menu.Popup` , and its trigger gets a chevron by default.",
      render: <MenuSubmenuExample />,
      code: exampleSources["menu/submenu"],
    },
  ],
  anatomy: "import { Menu, MenuItem, MenuPopup, MenuPortal, MenuPositioner, MenuSeparator, MenuTrigger } from \"@minthe-ui/ui/menu\";\n<Menu>\n  <MenuTrigger\n    render={\n      <Button size=\"base\" variant=\"secondary\">\n        Actions\n      </Button>\n    }\n  />\n  <MenuPortal>\n    <MenuPositioner align=\"start\">\n      <MenuPopup>\n        <MenuItem>\n          <CircleHalfFill />\n          Add to library\n        </MenuItem>\n        <MenuItem disabled>Export</MenuItem>\n        <MenuSeparator />\n        <MenuItem variant=\"destructive\">Delete</MenuItem>\n      </MenuPopup>\n    </MenuPositioner>\n  </MenuPortal>\n</Menu>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "open, defaultOpen, onOpenChange",
          type: "Base UI",
          description: "`open` defaults to `false` and `modal` to `true` .",
        },
      ],
    },
    {
      part: "Trigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          required: true,
          description: "Required in practice, not by type: a ` ` .",
        },
      ],
    },
    {
      part: "Positioner",
      props: [
        {
          name: "side, align",
          type: "Base UI",
          description: "Defaults: `\"bottom\"` , `\"center\"` ; submenus `\"inline-end\"` , `\"start\"` . Ignored below 640px.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "Default 6",
          description: "Base UI: `0` .",
        },
      ],
    },
    {
      part: "Item",
      props: [
        {
          name: "variant",
          type: "\"default\" | \"destructive\"",
          default: "Default \"default\"",
          description: "Added by Minthe.",
        },
        {
          name: "disabled, onClick, closeOnClick",
          type: "boolean, function, boolean",
          description: "`closeOnClick` defaults to `true` . Disabled items stay focusable.",
        },
      ],
    },
    {
      part: "LinkItem",
      props: [
        {
          name: "href",
          type: "string",
          description: "Renders a real ` ` . Use `render={ }` for client routing.",
        },
        {
          name: "variant",
          type: "\"default\" | \"destructive\"",
          default: "Default \"default\"",
          description: "Added by Minthe. LinkItem has no `disabled` prop.",
        },
        {
          name: "closeOnClick",
          type: "boolean",
          default: "Default true",
          description: "Base UI: `false` . Closes after a client-side navigation too, so a router link needs no extra prop.",
        },
      ],
    },
    {
      part: "RadioGroup",
      props: [
        {
          name: "value, defaultValue, onValueChange, disabled",
          type: "Base UI",
          description: "`disabled` dims every item.",
        },
      ],
    },
    {
      part: "RadioItem",
      props: [
        {
          name: "value",
          type: "string",
          required: true,
          description: "`closeOnClick` defaults to `false` .",
        },
      ],
    },
    {
      part: "CheckboxItem",
      props: [
        {
          name: "checked, defaultChecked, onCheckedChange, disabled",
          type: "boolean",
          default: "Default false",
          description: "`closeOnClick` defaults to `false` .",
        },
      ],
    },
    {
      part: "CheckboxItemIndicator",
      props: [
        {
          name: "side",
          type: "\"start\" | \"end\"",
          default: "Default \"start\"",
          description: "Added by Minthe. `keepMounted` defaults to `true` .",
        },
      ],
    },
    {
      part: "CheckboxItemSwitch",
      props: [
        {
          name: "keepMounted",
          type: "boolean",
          default: "Default true",
          description: "Base UI: `false` . A switch track at the end of the row; no children.",
        },
      ],
    },
    {
      part: "SubmenuTrigger",
      props: [
        {
          name: "disabled",
          type: "boolean",
          default: "Default false",
          description: "Minthe appends the chevron.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "aria-current",
          type: "boolean | \"true\" | \"false\" | \"page\" | \"step\" | \"location\" | \"date\" | \"time\"",
          default: "Item",
          description: "`\"page\"` on the current page's `LinkItem` , `\"true\"` on the `SubmenuTrigger` that holds it. The row takes the highlighted look while no other row is highlighted. Do not repaint it with CSS; a selectable option is a `RadioItem` .",
        },
      ],
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "CheckboxItem",
        accepts: ["hidden", "order-*"],
        lookWith: [""],
      },
      {
        part: "Group",
        accepts: ["hidden"],
        lookWith: [""],
      },
      {
        part: "GroupLabel",
        accepts: ["hidden", "tabular-nums"],
        lookWith: [""],
      },
      {
        part: "Item",
        accepts: ["hidden", "order-*"],
        lookWith: ["variant"],
      },
      {
        part: "ItemLabel",
        accepts: ["truncate", "line-clamp-*", "flex", "flex-col", "items-*", "gap-*"],
        lookWith: [""],
      },
      {
        part: "LinkItem",
        accepts: ["hidden", "order-*"],
        lookWith: ["variant"],
      },
      {
        part: "Popup",
        accepts: ["w-*", "min-w-*", "max-w-*"],
        lookWith: [""],
      },
      {
        part: "RadioGroup",
        accepts: ["hidden"],
        lookWith: [""],
      },
      {
        part: "RadioItem",
        accepts: ["hidden", "order-*"],
        lookWith: [""],
      },
      {
        part: "Separator",
        accepts: ["hidden", "py-*"],
        lookWith: [""],
      },
      {
        part: "SubmenuTrigger",
        accepts: ["hidden", "order-*"],
        lookWith: [""],
      },
      {
        part: "Positioner",
        accepts: ["z-*"],
        lookWith: [""],
      },
    ],
  },
  stylingHooks: [
    {
      name: "Styling hooks",
      description: "Hooks follow `menu-<part-kebab>`, plus `menu-submenu-trigger-indicator` (the chevron), `menu-checkbox-item-indicator-box`, `menu-checkbox-item-switch-track` and `-thumb`, and `menu-separator-line`. Trigger, the items, and SubmenuTrigger drop their value when you pass `render`. LinkItem gets `data-highlighted` but never `data-disabled`. The current-page look keys on your own `aria-current` and on `data-item-highlighted`, which Popup carries while any of its rows is highlighted. Use that attribute instead of `:has([data-highlighted])`: in Chrome, a `:has` on a state that changes on every hover can restyle the whole page each time. Pair a hover look with a state: `[data-component-item=\"menu-item\"][data-highlighted]:not([data-disabled])`.",
    },
  ],
  gotchas: [
    "Items reserve 32px at the end through a collapsing spacer Minthe appends, which the label takes first in a narrow popup and which shrinks to 8px on mobile. Do not override it with padding.",
    "A direct `<svg>` child of an item gets `size-4` and the token color, and every direct child sits 8px from the next. Do not wrap an icon in a `<span>` or add margins.",
    "Checkbox and radio items stay open on toggle: the row is the control, and the indicators are decorative with no handlers.",
    "Below 640px the menu is a bottom sheet with a backdrop and scroll lock, and submenus stack as further sheets. Do not build a separate mobile variant.",
    "A `Separator` right after an `<input>` (an inline `Combobox.Input` in the Popup) drops its vertical padding and beats any `py-*` you pass.",
    "Long lists scroll inside the Popup with the scrollbar hidden by design. Do not add `overflow` or `max-h`. When one long section crowds the menu, let the whole Popup scroll or move that section into a submenu, with an inline `Combobox` if it needs search; do not cap the section alone.",
    "Show a selected state with `CheckboxItemIndicator side=\"end\"` or a `RadioItem`, not a hand-colored check `<svg>` in `ItemEnd`.",
    "RadioItem with a description: order the children as `RadioItemIndicator`, up to two leading elements, the label (plain text or `ItemLabel`), then `ItemDescription`. `ItemDescription` is not designed for Item or CheckboxItem.",
    "A confirmation after a destructive item is a separate `AlertDialog`.",
  ],
  patterns: [
    {
      title: "Shortcut with Kbd",
      code: "import { MenuItem, MenuItemShortcut } from \"@minthe-ui/ui/menu\";\n<MenuItem aria-keyshortcuts=\"Meta+Shift+S\" onClick={save}>\n  <Globe />\n  Save to cloud\n  <MenuItemShortcut>\n    <Kbd meta shift>\n      S\n    </Kbd>\n  </MenuItemShortcut>\n</MenuItem>",
    },
    {
      title: "Settings group (switch and end check mark)",
      code: "import { MenuCheckboxItem, MenuCheckboxItemIndicator, MenuCheckboxItemSwitch, MenuGroup, MenuGroupLabel } from \"@minthe-ui/ui/menu\";\n<MenuGroup>\n  <MenuGroupLabel>Appearance</MenuGroupLabel>\n  <MenuCheckboxItem checked={dark} onCheckedChange={setDark}>\n    Dark mode\n    <MenuCheckboxItemSwitch />\n  </MenuCheckboxItem>\n  <MenuCheckboxItem defaultChecked>\n    Line numbers\n    <MenuCheckboxItemIndicator side=\"end\" />\n  </MenuCheckboxItem>\n</MenuGroup>",
    },
    {
      title: "Controlled single select with descriptions",
      code: "import { MenuItemDescription, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuRadioItemIndicator } from \"@minthe-ui/ui/menu\";\n<MenuPopup className=\"max-w-75\">\n  <MenuRadioGroup value={sort} onValueChange={setSort}>\n    <MenuRadioItem value=\"relevance\">\n      <MenuRadioItemIndicator />\n      Relevance\n      <MenuItemDescription>Best matches first</MenuItemDescription>\n    </MenuRadioItem>\n    <MenuRadioItem value=\"recent\">\n      <MenuRadioItemIndicator />\n      Most recent\n    </MenuRadioItem>\n  </MenuRadioGroup>\n</MenuPopup>",
    },
  ],
})
