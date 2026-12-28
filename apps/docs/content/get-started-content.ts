import { uiPackageSpecifier } from "@/content/package-metadata"

export const installPackageCommands = [
  {
    id: "pnpm",
    label: "pnpm",
    language: "bash",
    code: `pnpm add ${uiPackageSpecifier}`,
  },
  {
    id: "npm",
    label: "npm",
    language: "bash",
    code: `npm install ${uiPackageSpecifier}`,
  },
  {
    id: "yarn",
    label: "yarn",
    language: "bash",
    code: `yarn add ${uiPackageSpecifier}`,
  },
  {
    id: "bun",
    label: "bun",
    language: "bash",
    code: `bun add ${uiPackageSpecifier}`,
  },
] as const

export const installCssTabs = [
  {
    id: "tailwind",
    label: "One line",
    language: "css",
    code: `@import "@minthe-ui/ui/tailwind.css";`,
  },
  {
    id: "theme",
    label: "Own Tailwind entry",
    language: "css",
    code: `@import "tailwindcss";
@import "@minthe-ui/theme/theme.css";
@source "../node_modules/@minthe-ui/ui/dist";`,
  },
] as const

export const installLayoutCode = `import { KbdPlatformScript } from "@minthe-ui/ui/kbd";
import { Toaster } from "@minthe-ui/ui/toast";
import { TooltipProvider } from "@minthe-ui/ui/tooltip";

<body>
  <KbdPlatformScript />
  <TooltipProvider>{children}</TooltipProvider>
  <Toaster />
</body>`

export const installCnCode = `export { cn } from "@minthe-ui/ui/cn";`

export const installImportCode = `import { Button } from "@minthe-ui/ui/button";
import { Dialog } from "@minthe-ui/ui/dialog";`

export const brandThemeCode = `import { createTheme, themeToCss } from "@minthe-ui/theme/theming";

const css = themeToCss(createTheme({ brand: { light: "#3e63dd" } }));

// then, on the html element
<html data-minthe-theme>`

export const installPitfalls: [string, string][] = [
  [
    "No Preflight",
    "Minthe ships Tailwind utilities, not a reset. Include Tailwind's base reset, which the one-line entry already imports.",
  ],
  [
    "Missing @source",
    "Tailwind does not scan node_modules. Use @minthe-ui/ui/tailwind.css, or add @source for @minthe-ui/ui/dist when you import the theme yourself.",
  ],
  [
    "prefix()",
    "Minthe does not support it. The class names in the JavaScript have no prefix.",
  ],
  [
    "Duplicate CSS entries",
    "Import either @minthe-ui/ui/tailwind.css or your own Tailwind + theme entry, not both. Loading both duplicates the theme and utilities.",
  ],
]

export const rootLayoutParts: [string, string][] = [
  [
    "KbdPlatformScript",
    "Shows every Kbd in the user's platform form, such as ⌘K, before the page paints.",
  ],
  [
    "TooltipProvider",
    "Shares one open delay across tooltips, so the next one opens at once. It is the same component as `Tooltip.Provider`.",
  ],
  [
    "Toaster",
    "Mount exactly one per app. `toast()` does nothing until it mounts.",
  ],
]

export const themeDirectionRows: [string, string][] = [
  [
    'class="dark"',
    "Turns on dark mode. The tokens follow the class, not the system setting.",
  ],
  [
    'dir="rtl"',
    "Sets right-to-left (RTL) layout. Pair it with Base UI's `DirectionProvider`.",
  ],
  [
    "--mint-border-radius",
    "Sets every corner radius. The default is 6px.",
  ],
  [
    "data-minthe-theme",
    "Applies your brand colors from `createTheme` and `themeToCss`.",
  ],
]

export const agentsMdSnippet = `UI in this repo uses @minthe-ui/ui. Read the agent docs at <docs-origin>/agents/index.md before
writing any JSX or Tailwind classes; they list the primitives and what className
may change. Before handing UI work over, run the lint and fix what it finds.`

export const agentNetworkRows: [string, string][] = [
  [
    "Claude Code",
    '`"Bash(curl -fsSL <docs-origin>/agents/*)"` in `permissions.allow`',
  ],
  [
    "Codex",
    "`network_access = true` under `[sandbox_workspace_write]` in `config.toml`",
  ],
]

export const agentLintRowData: [string, string][] = [
  [
    "minthe/no-restyle",
    "A class the part does not accept (the message names the classes it does accept)",
  ],
  [
    "minthe/icon-button-needs-label",
    "An icon-only Button without `aria-label` or `aria-labelledby`",
  ],
  [
    "minthe/no-onclick-navigation",
    "A Button whose `onClick` only navigates, which should render as a link",
  ],
  [
    "minthe/no-loading-and-disabled",
    "`loading` and `disabled` on the same Button; loading already blocks presses and keeps focus",
  ],
  [
    "minthe/no-list-child-spacing",
    "A margin on a child of a Menu, Context menu, Select, or Combobox row or trigger, which breaks the columns",
  ],
]

export const refusedClassSteps: {
  title: string
  id: string
  description: string
}[] = [
  {
    title: "Look for a prop",
    id: "look-for-a-prop",
    description:
      "Check for a prop such as `variant`, `size`, `surface`, `shape`, or `active`.",
  },
  {
    title: "Use a wrapper",
    id: "use-a-wrapper",
    description:
      "Put the class on your own element and use Minthe tokens.",
  },
  {
    title: "Report a gap",
    id: "report-a-gap",
    description:
      "Open an issue for the missing prop or variant, or use a wrapper in the meantime.",
  },
]

export const thisSiteRows: [string, string][] = [
  ["<page URL>.md", "That page as Markdown"],
  ["/agents/index.md", "Every page the agent docs index links, without examples"],
  ["/llms.txt", "An index of every page"],
  ["/llms-full.txt", "All pages in one file"],
]
