import { DrawerPlayground } from "@/components/playgrounds/drawer"
import DrawerEditProfileExample from "@/components/examples/drawer/edit-profile"
import DrawerDeploymentLogExample from "@/components/examples/drawer/deployment-log"
import DrawerStackedExample from "@/components/examples/drawer/stacked"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "drawer",
  title: "Drawer",
  description:
    "Modal side panel on Base UI `Drawer` : a 550px panel from the inline-end edge at 640px and wider, and a full-width bottom sheet with swipe-to-dismiss below that. Header and Footer stay pinned; only Content scrolls.",
  group: "Components",
  playground: <DrawerPlayground />,
  examples: [
    {
      id: "edit-profile",
      title: "Form",
      description:
        "A side panel for an edit form. Fields inside take `surface={2}` because the drawer popup is surface 1.",
      render: <DrawerEditProfileExample />,
      code: exampleSources["drawer/edit-profile"],
    },
    {
      id: "deployment-log",
      title: "Long content",
      description:
        "Only `Drawer.Content` scrolls. The header and the footer stay pinned.",
      render: <DrawerDeploymentLogExample />,
      code: exampleSources["drawer/deployment-log"],
    },
    {
      id: "stacked",
      title: "Stacked",
      description:
        "A drawer opened from inside another. The parent recedes and dims until the child closes.",
      render: <DrawerStackedExample />,
      code: exampleSources["drawer/stacked"],
    },
  ],
  anatomy: "import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerPopup, DrawerPortal, DrawerTitle, DrawerTrigger, DrawerViewport } from \"@minthe-ui/ui/drawer\";\n<Drawer>\n  <DrawerTrigger\n    render={\n      <Button size=\"base\" variant=\"secondary\">\n        Open drawer\n      </Button>\n    }\n  />\n  <DrawerPortal>\n    <DrawerBackdrop />\n    <DrawerViewport>\n      <DrawerPopup>\n        <DrawerHeader>\n          <DrawerTitle>Edit profile</DrawerTitle>\n          <DrawerDescription>\n            Changes are saved to your account as soon as you confirm.\n          </DrawerDescription>\n        </DrawerHeader>\n        <DrawerContent>\n          <p className=\"text-15-regular text-text-main-base\">Body copy.</p>\n        </DrawerContent>\n        <DrawerFooter>\n          <DrawerClose\n            render={\n              <Button size=\"base\" variant=\"secondary\">\n                Cancel\n              </Button>\n            }\n          />\n          <Button size=\"base\" variant=\"primary\">\n            Confirm\n          </Button>\n        </DrawerFooter>\n      </DrawerPopup>\n    </DrawerViewport>\n  </DrawerPortal>\n</Drawer>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "swipeDirection",
          type: "\"up\" | \"down\" | \"left\" | \"right\"",
          description: "Minthe default: `\"down\"` below 640px, the inline-end side (`\"right\"` , or `\"left\"` in RTL) from 640px up. Leave it: Popup transforms assume those edges. The server render assumes desktop, so do not read it before mount.",
        },
        {
          name: "open, defaultOpen",
          type: "boolean",
          default: "Default false",
          description: "",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "`eventDetails.reason` includes `\"close-press\"` , `\"escape-key\"` , `\"outside-press\"` , and `\"swipe\"` ; `eventDetails.cancel()` keeps the drawer open.",
        },
        {
          name: "onOpenChangeComplete",
          type: "(open) => void",
          description: "Fires after the slide animation.",
        },
        {
          name: "modal",
          type: "true | false | \"trap-focus\"",
          default: "Default true",
          description: "Minthe does not style the non-modal mode.",
        },
        {
          name: "disablePointerDismissal",
          type: "boolean",
          default: "Default false",
          description: "Ignores backdrop presses.",
        },
        {
          name: "triggerId",
          type: "string | null",
          description: "The `id` of the Trigger the drawer belongs to, for a controlled drawer opened from several Triggers.",
        },
      ],
    },
    {
      part: "Viewport",
      props: [
        {
          name: "insetTop",
          type: "string",
          description: "A CSS length (`\"var(--header-height)\"` , `\"56px\"` ). From 640px up it moves the side panel down by this much and shortens it, keeping its 16px gaps below a sticky header. The mobile sheet ignores it. Use it instead of padding or `top-*` .",
        },
      ],
    },
    {
      part: "Popup",
      props: [
        {
          name: "data-no-stack",
          type: "boolean",
          description: "A presence attribute (`data-no-stack={false}` still applies it). The parent keeps its position and skips the dim while a child Drawer is open.",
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
        part: "Content",
        accepts: ["gap-*", "grid", "grid-cols-*", "items-*", "justify-*"],
        lookWith: [""],
      },
      {
        part: "Description",
        accepts: ["text-pretty", "text-balance", "tabular-nums"],
        lookWith: [""],
      },
      {
        part: "Footer",
        accepts: ["items-*", "justify-*", "gap-*", "flex-col", "flex-wrap"],
        lookWith: [""],
      },
      {
        part: "Header",
        accepts: ["items-*", "justify-*", "gap-*"],
        lookWith: [""],
      },
      {
        part: "Title",
        accepts: ["text-pretty", "text-balance", "truncate"],
        lookWith: [""],
      },
      {
        part: "Viewport",
        accepts: ["z-*", "print:hidden"],
        lookWith: [""],
      },
    ],
  },
  stylingHooks: [
    {
      name: "Styling hooks",
      description: "Hooks follow `drawer-<part-kebab>`, plus `drawer-scroll-area` (Content's scroll root) and the built-ins `drawer-grabber` (mobile drag bar), `drawer-corner-close` (the desktop X), and `drawer-corner-close-icon`. Trigger and Close keep `button` when you pass `render`. Inside Content, ScrollArea keeps its `scroll-area-*` values; scope them with `[data-component-item=\"drawer-scroll-area\"]`. Popup gets `data-swiping` while dragged and `data-nested-drawer-open` while a child drawer is open. `data-swipe-direction` exists, but layout follows the 640px breakpoint, so use that media query instead. Backdrop, Viewport, and Popup render in `<body>`, so start selectors from a `drawer-*` value.",
    },
  ],
  gotchas: [
    "`Root` is already a Client Component, so the rest of the tree can sit in a Server Component.",
    "The built-in X is hidden below 640px. Give every drawer a Footer `Close`, or swipe, backdrop, and <kbd>Esc</kbd> are the only mobile exits.",
    "Put scrolling content inside `Drawer.Content` only. Do not wrap it in another overflow container; Header and Footer never scroll.",
    "A parent Drawer recedes only for a child Drawer, so `data-no-stack` matters only there. A child Dialog or AlertDialog under a `modal={false}` drawer covers the whole viewport.",
    "On desktop, Header, Content, and Footer carry `data-base-ui-swipe-ignore`, so selecting text never starts a dismiss swipe. Below 640px only Content keeps it, so the sheet swipes from the handle, Header, and Footer. Add the attribute to your own element only when it must never start a swipe.",
    "RTL needs a Base UI `DirectionProvider` around the app (see the [Install guide](/docs/get-started/install.md)).",
  ],
  patterns: [
    {
      title: "Controlled, with a dirty-form guard",
      code: "import { Drawer } from \"@minthe-ui/ui/drawer\";\n\"use client\";\nconst [open, setOpen] = useState(false);\n<Drawer\n  open={open}\n  onOpenChange={(next, details) => {\n    if (!next && dirty && details.reason !== \"close-press\") {\n      details.cancel();\n      return;\n    }\n    setOpen(next);\n  }}\n>",
    },
    {
      title: "Parent that stays put under a child drawer",
      code: "import { DrawerPopup } from \"@minthe-ui/ui/drawer\";\n<DrawerPopup data-no-stack={keepVisible ? \"\" : undefined}>",
    },
    {
      title: "Side panel below a sticky header (the Backdrop, when rendered, still covers the whole window)",
      code: "import { DrawerBackdrop, DrawerPopup, DrawerPortal, DrawerViewport } from \"@minthe-ui/ui/drawer\";\n<DrawerPortal>\n  <DrawerBackdrop />\n  <DrawerViewport insetTop=\"var(--header-height)\">\n    <DrawerPopup>…</DrawerPopup>\n  </DrawerViewport>\n</DrawerPortal>",
    },
    {
      title: "Form with a submit button in the Footer",
      code: "import { DrawerClose, DrawerContent, DrawerFooter } from \"@minthe-ui/ui/drawer\";\n<DrawerContent>\n  <form action={save} className=\"flex flex-col gap-3\" id=\"profile\">\n    <Input.Group surface={2}>…</Input.Group>\n  </form>\n</DrawerContent>\n<DrawerFooter>\n  <DrawerClose render={<Button size=\"base\" variant=\"secondary\">Cancel</Button>} />\n  <Button form=\"profile\" size=\"base\" type=\"submit\" variant=\"primary\">Save</Button>\n</DrawerFooter>",
    },
  ],
})
