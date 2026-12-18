export const installRegistryCommands = [
  {
    id: "pnpm",
    label: "pnpm",
    language: "bash",
    code: "pnpm dlx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json",
  },
  {
    id: "npm",
    label: "npm",
    language: "bash",
    code: "npx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json",
  },
  {
    id: "yarn",
    label: "yarn",
    language: "bash",
    code: "yarn dlx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json",
  },
  {
    id: "bun",
    label: "bun",
    language: "bash",
    code: "bunx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json",
  },
] as const

export const installAddCommands = [
  {
    id: "pnpm",
    label: "pnpm",
    language: "bash",
    code: "pnpm dlx shadcn@latest add @minthe/button",
  },
  {
    id: "npm",
    label: "npm",
    language: "bash",
    code: "npx shadcn@latest add @minthe/button",
  },
  {
    id: "yarn",
    label: "yarn",
    language: "bash",
    code: "yarn dlx shadcn@latest add @minthe/button",
  },
  {
    id: "bun",
    label: "bun",
    language: "bash",
    code: "bunx shadcn@latest add @minthe/button",
  },
] as const

export const installCssCode = `@import "@minthe/theme/index.css";

@custom-variant dark (&:is(.dark *));`

export const installFontCommand =
  "pnpm add @fontsource-variable/inter @fontsource-variable/paper-mono"

export const installFontCode = `import localFont from "next/font/local";

const inter = localFont({
  src: "./InterVariable.woff2", variable: "--font-inter", weight: "100 900",
});
const mono = localFont({
  src: "./PaperMono.woff2", variable: "--font-paper-mono", weight: "100 800",
  adjustFontFallback: false,
});

<html className={\`\${inter.variable} \${mono.variable}\`}>`

export const installLayoutCode = `import { TooltipProvider } from "@minthe/ui/tooltip";
import { Toaster, ToastProvider } from "@minthe/ui/toast";

const themeScript = \`try{var t=window.localStorage.getItem("minthe-theme");if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}\`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ToastProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster />
        </ToastProvider>
      </body>
    </html>
  );
}`

export const installCnCode = `export { cn } from "./cn";`

export const installImportCode = `import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";`

export const brandThemeCode = `import { createTheme, themeToCss } from "@minthe/theme/theming";

const css = themeToCss(createTheme({ brand: { light: "#3e63dd" } }));

// then, on the html element
<html data-minthe-theme>`

export const installPitfalls: [string, string][] = [
  [
    "tokens.css imported in app CSS",
    "Raw scale names bypass the semantic aliases. Import @minthe/theme/index.css instead.",
  ],
  [
    "No Preflight",
    "Minthe does not ship Tailwind's base reset. Your app must include it.",
  ],
  [
    "prefix()",
    "Minthe does not support a Tailwind prefix. The component class names have no prefix.",
  ],
  [
    "postcss-import",
    "Remove it. Tailwind v4 resolves the @import lines itself.",
  ],
]

export const rootLayoutParts: [string, string][] = [
  [
    "themeScript",
    "Adds class=\"dark\" before the first paint when the stored Minthe theme is dark.",
  ],
  [
    "ToastProvider",
    "Owns the toast manager. Wrap the app once.",
  ],
  [
    "Toaster",
    "Mount exactly one per app. toast() does nothing until it mounts.",
  ],
  [
    "TooltipProvider",
    "Shares one open delay across tooltips, so the next one opens at once.",
  ],
  [
    "DirectionProvider",
    "Base UI reads direction from DirectionProvider, not from the dir attribute alone.",
  ],
]

export const themeDirectionRows: [string, string][] = [
  [
    'class="dark"',
    "Turns on dark mode. The tokens follow the class, not the system setting.",
  ],
  [
    'dir="rtl"',
    "Sets right-to-left (RTL) layout. Pair it with Base UI's DirectionProvider.",
  ],
  [
    "--mint-border-radius",
    "Sets every corner. The default is 6px.",
  ],
  [
    "data-minthe-theme",
    "Applies your brand colors from createTheme and themeToCss.",
  ],
]

export const agentsMdSnippet = `UI in this repo uses @minthe/ui. Read AGENTS.md and /docs/get-started/for-agents
before writing any JSX or Tailwind classes; it lists the primitives and what
className may change. Before handing UI work over, run the lint and fix what it finds.`

export const agentClientTabs = [
  {
    id: "claude-code",
    label: "Claude Code",
    language: "json",
    code: `{
  "permissions": {
    "allow": [
      "Bash(curl -fsSL https://<domain>/llms.txt)",
      "Bash(curl -fsSL https://<domain>/docs/**/*.md)"
    ]
  }
}`,
  },
  {
    id: "cursor",
    label: "Cursor",
    language: "md",
    code: `---
alwaysApply: true
---

Minthe UI uses @minthe/ui. Read https://<domain>/llms.txt before writing
JSX or Tailwind classes, and fetch the page for each component first.`,
  },
  {
    id: "codex",
    label: "Codex",
    language: "toml",
    code: `[sandbox_workspace_write]
network_access = true`,
  },
] as const

export const agentsLintConfig = `import minthe from "@minthe/eslint-plugin"

export default [
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { minthe },
    rules: {
      "minthe/no-restyle": "error",
      "minthe/icon-button-needs-label": "error",
      "minthe/no-onclick-navigation": "error",
      "minthe/no-loading-and-disabled": "error",
      "minthe/no-list-child-spacing": "error",
    },
  },
]`

export const agentNetworkRows: [string, string][] = [
  [
    "Claude Code",
    '"Bash(curl -fsSL https://<domain>/llms.txt)" in permissions.allow',
  ],
  [
    "Codex",
    "network_access = true under [sandbox_workspace_write] in config.toml",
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
    description: "Put the class on your own element and use Minthe semantic tokens.",
  },
  {
    title: "Report a gap",
    id: "report-a-gap",
    description:
      "Ask for the missing prop or variant. The fix ships in a new version rather than a fork.",
  },
]

export const thisSiteRows: [string, string][] = [
  ["<page URL>.md", "That page as Markdown"],
  ["/llms.txt", "An index of every page"],
  ["/llms-full.txt", "All pages in one file"],
  ["/docs/get-started/for-agents.md", "This page as Markdown"],
]
