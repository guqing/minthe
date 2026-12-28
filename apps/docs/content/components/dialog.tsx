import { DialogPlayground } from "@/components/playgrounds/dialog"
import DialogRenameExample from "@/components/examples/dialog/rename"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "dialog",
  title: "Dialog",
  description:
    "Centered modal popup, 400px wide and capped at 450px tall, with a ghost X. Two more variants: `announcement` (feature news: a non-modal card in the bottom-end corner with no backdrop, an optional top image, and a round close button on the corner) and `document` (long reads such as a changelog: 575×800px with a header bar).",
  group: "Components",
  playground: <DialogPlayground />,
  examples: [
    {
      id: "rename",
      title: "Form",
      description:
        "A short form. Cancel is a `Dialog.Close` , and the confirm is a plain Button that closes the dialog through state.",
      render: <DialogRenameExample />,
      code: exampleSources["dialog/rename"],
    },
  ],
  anatomy: "import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogPopup, DialogPortal, DialogTitle, DialogTrigger, DialogViewport } from \"@minthe-ui/ui/dialog\";\n<Dialog>\n  <DialogTrigger\n    render={\n      <Button size=\"base\" variant=\"secondary\">\n        Open dialog\n      </Button>\n    }\n  />\n  <DialogPortal>\n    <DialogBackdrop />\n    <DialogViewport>\n      <DialogPopup>\n        <DialogHeader>\n          <DialogTitle>Rename file</DialogTitle>\n          <DialogDescription>\n            Give the file a new name. Links to the old name keep working.\n          </DialogDescription>\n        </DialogHeader>\n        <DialogContent>\n          {/* anything taller than the header; scrolls */}\n        </DialogContent>\n        <DialogFooter>\n          <DialogClose\n            render={\n              <Button size=\"base\" variant=\"secondary\">\n                Cancel\n              </Button>\n            }\n          />\n          <Button onClick={rename} size=\"base\" variant=\"primary\">\n            Rename\n          </Button>\n        </DialogFooter>\n      </DialogPopup>\n    </DialogViewport>\n  </DialogPortal>\n</Dialog>",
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
          description: "Fires for Esc , backdrop, X, Close, and Trigger; `eventDetails.reason` tells which.",
        },
        {
          name: "onOpenChangeComplete",
          type: "(open) => void",
          description: "Fires after the transition (about 150ms after closing). Run post-close work (navigation, focus moves, resets) here, not in a `setTimeout` .",
        },
        {
          name: "modal",
          type: "true | \"trap-focus\" | false",
          default: "Default true",
          description: "`true` traps focus, locks scroll, and blocks outside pointer events.",
        },
        {
          name: "disablePointerDismissal",
          type: "boolean",
          default: "Default false",
          description: "Ignores backdrop clicks; Esc still closes.",
        },
        {
          name: "triggerId",
          type: "string | null",
          description: "The `id` of the Trigger the dialog belongs to, for a controlled dialog opened from several Triggers.",
        },
        {
          name: "variant",
          type: "\"default\" | \"announcement\" | \"document\"",
          default: "Default \"default\"",
          description: "`\"announcement\"` : `modal` defaults to `false` and `disablePointerDismissal` to `true` , no Backdrop, bottom-end with 16px gaps, a round 28px close on the top corner. `\"document\"` : up to 575×800px, with a 36px Header bar that shows Title and Description as meta text and holds the close.",
        },
      ],
    },
    {
      part: "Trigger",
      props: [
        {
          name: "payload",
          type: "unknown",
          description: "Delivered to Root's function children.",
        },
      ],
    },
    {
      part: "Backdrop",
      props: [
        {
          name: "forceRender",
          type: "boolean",
          description: "Leave unset: Minthe renders the Backdrop under a Drawer and skips it inside another dialog.",
        },
      ],
    },
    {
      part: "Dismiss",
      props: [
        {
          name: "variant",
          type: "\"primary\" | \"secondary\" | \"tertiary\" | \"ghost\" | \"brand\" | \"destructive\"",
          default: "Default \"secondary\"",
          description: "Use `\"ghost\"` for a quieter dismiss; keep `\"primary\"` for the main action.",
        },
      ],
    },
    {
      part: "Popup",
      props: [
        {
          name: "initialFocus, finalFocus",
          type: "boolean | RefObject<HTMLElement | null> | function",
          description: "Default to the first tabbable element on open and the trigger on close.",
        },
        {
          name: "data-no-stack",
          type: "boolean",
          description: "A presence attribute: `data-no-stack={false}` still applies it. The parent stays in place and undimmed while a nested child is open.",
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
        {
          name: "id",
          type: "string",
          default: "Title",
          description: "Use it for `aria-labelledby` on controls in Content.",
        },
        {
          name: "className",
          type: "string",
          default: "Backdrop",
          description: "A plain string, not Base UI's function form.",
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
        accepts: ["items-*", "justify-*", "gap-*", "grid", "grid-cols-*"],
        lookWith: [""],
      },
      {
        part: "Description",
        accepts: ["text-pretty", "text-balance", "tabular-nums"],
        lookWith: [""],
      },
      {
        part: "Footer",
        accepts: ["items-*", "justify-*", "gap-*", "grid", "grid-cols-*", "flex-col", "flex-wrap"],
        lookWith: [""],
      },
      {
        part: "Header",
        accepts: ["items-*", "justify-*", "gap-*", "grid", "grid-cols-*"],
        lookWith: [""],
      },
      {
        part: "Popup",
        accepts: ["w-*", "max-w-*"],
        lookWith: [""],
      },
      {
        part: "Title",
        accepts: ["text-pretty", "text-balance", "truncate"],
        lookWith: [""],
      },
      {
        part: "Viewport",
        accepts: ["z-*"],
        lookWith: [""],
      },
    ],
  },
  stylingHooks: [
    {
      name: "Styling hooks",
      description: "Hooks follow `dialog-<part-kebab>`, plus `dialog-scroll-area` (Content's scroll root) and the built-in X, `dialog-corner-close` with `dialog-corner-close-icon`. Trigger and Close keep `button` when you pass `render`; target `[data-component-item=\"button\"][data-popup-open]` or give the Button your own `data-component-item`. Popup has `data-variant`, so scope a variant with `[data-variant=\"document\"] [data-component-item=\"dialog-header\"]`. `data-nested-dialog-open` marks a parent with an open child.",
    },
  ],
  gotchas: [
    "Popup renders the X (ghost, top-end, `aria-label=\"Close\"`). Header's `pe-8` clears it, so keep titles in Header. The close belongs to the variant; you cannot restyle or move it.",
    "Content beyond the 450px cap (800px for `document`) must sit inside `Dialog.Content` to scroll.",
    "Announcement actions: with two real actions (Continue and Learn more), keep both in the Footer and the corner close stays. With one action, the second button is `Dialog.Dismiss` (label as children, \"Dismiss\" by default), and the corner close disappears on its own. Do not add `Dialog.Close` buttons labeled \"Dismiss\" or \"Not now\".",
    "An announcement has no Backdrop (it would render nothing) and is non-modal, so keep it short with no form. A narrow announcement is the same variant at 245px (`className=\"w-61.25\"`).",
    "Body copy in Content is unstyled: give paragraphs `text-15-regular text-text-main-base`.",
    "No mobile sheet mode: the popup stays centered, and `max-w-full` keeps it inside narrow screens. Use `Drawer` for a bottom sheet.",
    "Motion is built in (fade plus scale, backdrop on the same clock). Add no duration, transition, or animation classes.",
  ],
  patterns: [
    {
      title: "Announcement with an image",
      code: "import { Dialog, DialogDescription, DialogFooter, DialogHeader, DialogMedia, DialogPopup, DialogPortal, DialogTitle, DialogViewport } from \"@minthe-ui/ui/dialog\";\n<Dialog variant=\"announcement\">\n  <DialogPortal>\n    <DialogViewport>\n      <DialogPopup>\n        <DialogMedia>\n          <Image alt=\"\" height={312} src=\"/feature.jpg\" width={800} />\n        </DialogMedia>\n        <DialogHeader>\n          <DialogTitle>New feature update</DialogTitle>\n          <DialogDescription>\n            You can now drive all your mail accounts.\n          </DialogDescription>\n        </DialogHeader>\n        <DialogFooter>…</DialogFooter>\n      </DialogPopup>\n    </DialogViewport>\n  </DialogPortal>\n</Dialog>",
    },
    {
      title: "Changelog",
      code: "import { Dialog, DialogBackdrop, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogPopup, DialogPortal, DialogTitle, DialogViewport } from \"@minthe-ui/ui/dialog\";\n<Dialog variant=\"document\">\n  <DialogPortal>\n    <DialogBackdrop />\n    <DialogViewport>\n      <DialogPopup>\n        <DialogHeader>\n          <DialogTitle>Changelog</DialogTitle>\n          <DialogDescription>Aug 17</DialogDescription>\n        </DialogHeader>\n        <DialogContent>…</DialogContent>\n        <DialogFooter>…</DialogFooter>\n      </DialogPopup>\n    </DialogViewport>\n  </DialogPortal>\n</Dialog>",
    },
    {
      title: "Form in the body, save that may keep it open",
      code: "import { DialogClose, DialogContent, DialogFooter, DialogTitle } from \"@minthe-ui/ui/dialog\";\n<DialogTitle>New note</DialogTitle>\n<DialogContent>\n  <Textarea.Root name=\"note\">\n    <Textarea.Header><Textarea.Label>Note</Textarea.Label></Textarea.Header>\n    <Textarea.Group><Textarea.Control onValueChange={setNote} value={note} /></Textarea.Group>\n  </Textarea.Root>\n</DialogContent>\n<DialogFooter>\n  <DialogClose render={<Button size=\"base\" variant=\"secondary\">Cancel</Button>} />\n  <Button onClick={handleSave} size=\"base\" variant=\"primary\">Save</Button>\n</DialogFooter>",
    },
  ],
})
