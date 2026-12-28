import { AlertDialogPlayground } from "@/components/playgrounds/alert-dialog"
import AlertDialogDeleteProjectExample from "@/components/examples/alert-dialog/delete-project"
import AlertDialogAsyncConfirmExample from "@/components/examples/alert-dialog/async-confirm"
import AlertDialogPublishExample from "@/components/examples/alert-dialog/publish"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "alert-dialog",
  title: "Alert dialog",
  description:
    "Modal confirmation card ( `role=\"alertdialog\"` ) that blocks until the user picks an action. It has no close X, and a backdrop click does not dismiss it.",
  group: "Components",
  playground: <AlertDialogPlayground />,
  examples: [
    {
      id: "delete-project",
      title: "Destructive confirm",
      description:
        "An irreversible action. Cancel comes first and gets focus; the destructive confirm comes last.",
      render: <AlertDialogDeleteProjectExample />,
      code: exampleSources["alert-dialog/delete-project"],
    },
    {
      id: "async-confirm",
      title: "Async confirm",
      description:
        "The confirm is a plain Button with `loading` , and the dialog closes once the request finishes.",
      render: <AlertDialogAsyncConfirmExample />,
      code: exampleSources["alert-dialog/async-confirm"],
    },
    {
      id: "publish",
      title: "Primary confirm",
      description:
        "A reversible action that still deserves a pause gets a primary confirm.",
      render: <AlertDialogPublishExample />,
      code: exampleSources["alert-dialog/publish"],
    },
  ],
  anatomy: "import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogPopup, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger, AlertDialogViewport } from \"@minthe-ui/ui/alert-dialog\";\n<AlertDialog>\n  <AlertDialogTrigger\n    render={\n      <Button size=\"base\" variant=\"destructive\">\n        Delete file\n      </Button>\n    }\n  />\n  <AlertDialogPortal>\n    <AlertDialogBackdrop />\n    <AlertDialogViewport>\n      <AlertDialogPopup>\n        <AlertDialogContent>\n          <AlertDialogTitle>Delete file?</AlertDialogTitle>\n          <AlertDialogDescription>\n            The file will be permanently deleted. This action cannot be undone.\n          </AlertDialogDescription>\n        </AlertDialogContent>\n        <AlertDialogFooter>\n          <AlertDialogClose\n            render={\n              <Button size=\"base\" variant=\"secondary\">\n                Cancel\n              </Button>\n            }\n          />\n          <AlertDialogClose\n            render={\n              <Button size=\"base\" variant=\"destructive\">\n                Delete\n              </Button>\n            }\n          />\n        </AlertDialogFooter>\n      </AlertDialogPopup>\n    </AlertDialogViewport>\n  </AlertDialogPortal>\n</AlertDialog>",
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
          name: "onOpenChangeComplete",
          type: "(open) => void",
          description: "Fires after the transition (about 150ms after closing). Run post-close work here, not in a `setTimeout` .",
        },
      ],
    },
    {
      part: "Backdrop",
      props: [
        {
          name: "forceRender",
          type: "boolean",
          description: "Leave unset: Minthe renders the Backdrop under a Drawer and skips it inside a Dialog.",
        },
      ],
    },
    {
      part: "Popup",
      props: [
        {
          name: "initialFocus, finalFocus",
          type: "boolean | RefObject | (type) => …",
          description: "Default to the first tabbable element on open and the trigger on close. Keep the defaults so Cancel gets focus, not the destructive button.",
        },
        {
          name: "data-no-stack",
          type: "boolean",
          description: "A presence attribute. On a parent Popup, keeps it in place and undimmed while a nested dialog is open.",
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
        accepts: ["gap-*"],
        lookWith: [""],
      },
      {
        part: "Description",
        accepts: ["text-pretty", "text-balance", "tabular-nums"],
        lookWith: [""],
      },
      {
        part: "Footer",
        accepts: ["justify-*", "flex-col", "flex-row"],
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
      description: "Hooks follow `alert-dialog-<part-kebab>`. Trigger and Close keep `button` when you pass `render`; target them with `[data-component-item=\"alert-dialog-footer\"] [data-component-item=\"button\"]`. Everything except the trigger portals to `document.body`, so do not scope selectors to a page wrapper.",
    },
  ],
  gotchas: [
    "There is no close X and a backdrop click does nothing: it closes through `Close`, <kbd>Esc</kbd>, or `open={false}`.",
    "Cancel (`variant=\"secondary\"`) goes on the start side and the confirm on the end side: `variant=\"destructive\"` for irreversible actions, `variant=\"primary\"` otherwise. Under a `modal={false}` Drawer, a nested confirm still covers the whole viewport.",
    "Mobile: the same centered card, not a bottom sheet. No part has `size`, `variant`, or `surface` props.",
  ],
  patterns: [
    {
      title: "**Controlled, no Trigger (opened from your app's logic), async confirm.** `handleDiscard` awaits the request with `pending` state, then calls `setOpen(false)`.",
      code: "import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogPopup, AlertDialogPortal, AlertDialogTitle, AlertDialogViewport } from \"@minthe-ui/ui/alert-dialog\";\n\"use client\";\nconst [open, setOpen] = useState(false);\n<AlertDialog onOpenChange={setOpen} open={open}>\n  <AlertDialogPortal>\n    <AlertDialogBackdrop />\n    <AlertDialogViewport>\n      <AlertDialogPopup>\n        <AlertDialogContent>\n          <AlertDialogTitle>Discard note?</AlertDialogTitle>\n          <AlertDialogDescription>\n            Your note will be lost.\n          </AlertDialogDescription>\n        </AlertDialogContent>\n        <AlertDialogFooter>\n          <AlertDialogClose\n            render={\n              <Button size=\"base\" variant=\"secondary\">\n                Go back\n              </Button>\n            }\n          />\n          <Button\n            loading={pending}\n            onClick={handleDiscard}\n            size=\"base\"\n            variant=\"destructive\"\n          >\n            Discard\n          </Button>\n        </AlertDialogFooter>\n      </AlertDialogPopup>\n    </AlertDialogViewport>\n  </AlertDialogPortal>\n</AlertDialog>;",
    },
  ],
})
