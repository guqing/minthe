import { ToastPlayground } from "@/components/playgrounds/toast"
import ToastActionExample from "@/components/examples/toast/action"
import ToastProgressExample from "@/components/examples/toast/progress"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "toast",
  title: "Toast",
  description:
    "Imperative, stacked notifications: mount `Toaster` once, then call `toast()` from client code.",
  group: "Components",
  playground: <ToastPlayground />,
  examples: [
    {
      id: "action",
      title: "With an action",
      description:
        "An action adds an action button and a Dismiss button. Pass a `timeout` , or the toast stays until someone closes it.",
      render: <ToastActionExample />,
      code: exampleSources["toast/action"],
    },
    {
      id: "progress",
      title: "Update in place",
      description:
        "Start a persistent toast, then update the same card when the work finishes.",
      render: <ToastProgressExample />,
      code: exampleSources["toast/progress"],
    },
  ],
  anatomy: "// app/layout.tsx — server file is fine, Toaster is already a client component\nimport { Toaster } from \"@minthe-ui/ui/toast\";\n\nexport default function RootLayout({ children }) {\n  return (\n    <html>\n      <body>\n        {children}\n        <Toaster />\n      </body>\n    </html>\n  );\n}\n\n// any client component\n(\"use client\");\nimport { Button } from \"@minthe-ui/ui/button\";\nimport { toast } from \"@minthe-ui/ui/toast\";\n\nconst RenameButton = () => (\n  <Button\n    onClick={() => toast(\"File renamed.\", { variant: \"success\" })}\n    size=\"small\"\n    variant=\"secondary\"\n  >\n    Rename\n  </Button>\n);",
  props: [
    {
      part: "Toaster",
      props: [
        {
          name: "limit",
          type: "number",
          default: "Default 5",
          description: "Visible toasts per stack. The oldest beyond it get `data-limited` and hide until newer ones close.",
        },
        {
          name: "position",
          type: "ToastPosition",
          default: "Default \"bottom-right\"",
          description: "The default for `toast()` calls without `position` . Applied in an effect after mount.",
        },
      ],
    },
    {
      part: "toast(message, opts?)",
      props: [
        {
          name: "message",
          type: "string",
          required: true,
          description: "The first argument and the only text slot; there is no description.",
        },
      ],
    },
    {
      part: "toast opts",
      props: [
        {
          name: "variant",
          type: "\"default\" | \"destructive\" | \"success\" | \"warning\" | \"info\"",
          default: "Default \"default\"",
          description: "Changes only the leading icon and its color.",
        },
        {
          name: "position",
          type: "\"top-left\" | \"top-center\" | \"top-right\" | \"bottom-left\" | \"bottom-center\" | \"bottom-right\"",
          description: "Defaults to the `Toaster` `position` . Physical corners, with no right-to-left (RTL) flip.",
        },
        {
          name: "timeout",
          type: "number",
          description: "In milliseconds. Defaults to `5000` , or to `0` when `action` is set. `0` means persistent. Pass it explicitly for a timed action toast.",
        },
        {
          name: "action",
          type: "{ label: string; onClick: () => void }",
          description: "Adds a primary action and a Dismiss button, hides the progress bar, and announces the toast assertively as an `alertdialog` .",
        },
        {
          name: "dismissLabel",
          type: "string",
          default: "Default \"Dismiss\"",
          description: "Rendered only when `action` is set.",
        },
        {
          name: "id, onClose, onRemove",
          type: "Base UI",
          description: "`onRemove` fires after the exit animation.",
        },
      ],
    },
    {
      part: "toast.close",
      props: [
        {
          name: "(toastId?)",
          type: "void",
          description: "Without an argument, it closes every toast.",
        },
      ],
    },
    {
      part: "toast.update",
      props: [
        {
          name: "(toastId, { message?, variant?, position?, timeout?, onClose?, onRemove? })",
          type: "void",
          description: "A `timeout` restarts the timer; omitting it keeps the stored one. `action` and `dismissLabel` are fixed at creation.",
        },
      ],
    },
    {
      part: "useManager()",
      props: [
        {
          name: "add, update, close, toasts",
          type: "ToastManager",
          description: "The hook returns these. `add({ message, ...opts })` takes the same options, with `message` inside the object.",
        },
      ],
    },
    {
      part: "Toast.Provider",
      props: [
        {
          name: "limit, toastManager, timeout",
          type: "Base UI",
          description: "Custom setup only. `timeout` defaults to `0` (Base UI: `5000` ).",
        },
      ],
    },
    {
      part: "Toast.Viewport",
      props: [
        {
          name: "position, className",
          type: "ToastPosition",
          default: "Default \"bottom-right\"",
          description: "Custom setup only.",
        },
      ],
    },
    {
      part: "Toast.List",
      props: [
        {
          name: "position",
          type: "ToastPosition",
          default: "Default \"bottom-right\"",
          description: "Custom setup only. It takes no `className` .",
        },
      ],
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Viewport",
        accepts: ["z-*", "sm:w-*", "md:w-*", "lg:w-*", "xl:w-*"],
        lookWith: [""],
      },
    ],
  },
  stylingHooks: [
    {
      name: "Styling hooks",
      description: "Values: `toast-viewport`, `toast-stack`, `toast`, `toast-card`, `toast-content`, `toast-icon`, `toast-title`, `toast-actions`, `toast-action`, `toast-close`, `toast-progress-track`, `toast-progress-indicator`. Under `Toaster`, `toast-viewport` is the full-screen live region and each `toast-stack` is one positioned column (change its width here); in a custom setup `toast-viewport` is the column. `toast-card` holds the background, shadow, and radius; `toast` is the moving shell. `toast-action` and `toast-close` are Buttons, so their `data-variant` is the Button variant. `toast` carries `data-position`, `data-variant`, `data-limited`, `data-swiping`, and `data-expanded` (stack hovered or focused); `toast-content` gets `data-behind` on every toast but the front one. Pair through the ancestor: `[data-component-item=\"toast\"][data-variant=\"destructive\"] [data-component-item=\"toast-card\"]`. Everything portals to `<body>`.",
    },
  ],
  gotchas: [
    "Mount exactly one `Toaster`; the manager is module-global. With two, only the last mounted shows toasts, and unmounting either stops them.",
    "`toast()` before `Toaster` mounts or during server rendering is dropped. After mount, a toast fired before the card chunk loads (fetched on idle or at the first `toast()`) waits in a queue. Add no `Suspense` or preload.",
    "Above `limit`, the oldest toasts stay in the DOM hidden, so `toasts.length` can exceed what is visible.",
    "Firing a toast from inside a modal Dialog or Drawer works with no extra wiring.",
    "Mobile: the stack spans the full width minus safe-area insets, and a swipe dismisses. RTL swipe mapping needs a Base UI `DirectionProvider`.",
    "Not available: description text, custom icons, custom children, per-toast `className`, anchored toasts. Use `Alert` or `Popover` instead.",
  ],
  patterns: [
    {
      title: "Persistent action toast that closes itself",
      code: "let id = \"\";\nid = toast(\"Updates will affect your live site.\", {\n  action: { label: \"Go to settings\", onClick: () => toast.close(id) },\n  dismissLabel: \"Not now\",\n});",
    },
    {
      title: "Progress then done, same card",
      code: "const id = toast(\"Uploading 3 files…\", { timeout: 0 });\nawait upload();\ntoast.update(id, {\n  message: \"3 files uploaded.\",\n  variant: \"success\",\n  timeout: 5000,\n});",
    },
    {
      title: "Scoped manager without the global import",
      code: "const { add } = useManager();\nadd({ message: \"Draft saved.\", variant: \"info\" });",
    },
  ],
})
